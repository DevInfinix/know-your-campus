import { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Stage, Layer, Image as KonvaImage, Line, Circle, Group } from 'react-konva';
import useImage from 'use-image';
import { Button, Spinner, Input, Textarea, Select, SelectItem } from "@heroui/react";
import { createClient } from '@supabase/supabase-js';
import { normalizePolygon, denormalizePolygon } from '../../../lib/coords';
import { getImageKitUrl } from '../../../lib/imagekit';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const HOTSPOT_TYPES = [
  { key: 'building', label: 'Building' },
  { key: 'room', label: 'Room' },
  { key: 'facility', label: 'Facility' },
  { key: 'point_of_interest', label: 'Point of Interest' },
];

const HotspotEditor = ({ hotspot, onSave, onDelete }) => {
  const [data, setData] = useState({ ...hotspot });

  const handleChange = (field, value) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="flex flex-col gap-2 p-2 border border-blue-500 rounded bg-white dark:bg-zinc-800">
      <h3 className="font-semibold text-lg">Edit Hotspot</h3>
      <Input 
        label="Title" 
        size="sm" 
        value={data.title} 
        onChange={e => handleChange('title', e.target.value)} 
      />
      <Select 
        label="Type" 
        size="sm" 
        selectedKeys={[data.type]} 
        onChange={e => handleChange('type', e.target.value)}
      >
        {HOTSPOT_TYPES.map(t => <SelectItem key={t.key}>{t.label}</SelectItem>)}
      </Select>
      <Textarea 
        label="Description" 
        size="sm" 
        value={data.description || ''} 
        onChange={e => handleChange('description', e.target.value)} 
      />
      <div className="flex justify-between mt-2 pt-2 border-t border-gray-200 dark:border-gray-700">
        <Button size="sm" color="danger" variant="flat" onPress={() => onDelete(data.id)}>Delete</Button>
        <Button size="sm" color="primary" onPress={() => onSave(data)}>Save Changes</Button>
      </div>
    </div>
  );
};

const MapEditorPage = () => {
  const { mapId } = useParams();
  const [mapData, setMapData] = useState(null);
  const [hotspots, setHotspots] = useState([]);
  const [selectedHotspotId, setSelectedHotspotId] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Drawing state
  const [isDrawing, setIsDrawing] = useState(false);
  const [newPoints, setNewPoints] = useState([]); // Array of {x, y} in pixels

  // Canvas refs
  const stageRef = useRef();

  // Load Map Data & Hotspots
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      
      // 1. Fetch Map
      const { data: map, error: mapError } = await supabase
        .from('maps')
        .select('*')
        .eq('id', mapId)
        .single();
      
      if (mapError) {
        console.error("Error fetching map:", mapError);
        alert("Failed to load map");
        setLoading(false);
        return;
      }
      setMapData(map);

      // 2. Fetch Hotspots
      const { data: hot, error: hotError } = await supabase
        .from('hotspots')
        .select('*')
        .eq('map_id', mapId);
        
      if (hotError) console.error("Error fetching hotspots:", hotError);
      else setHotspots(hot || []);
      
      setLoading(false);
    };
    fetchData();
  }, [mapId]);

  // Load Map Image
  const imageUrl = mapData ? getImageKitUrl(mapData.image_url) : null;
  const [image] = useImage(imageUrl, 'anonymous');

  // Handle Stage Click (Drawing)
  const handleStageClick = (e) => {
    if (!isDrawing) {
        // Deselect unless clicking on a shape (handled by shape onClick)
        const clickedOnEmpty = e.target === e.target.getStage();
        if (clickedOnEmpty) setSelectedHotspotId(null);
        return;
    }

    const stage = e.target.getStage();
    const point = stage.getRelativePointerPosition(); // Use relative if we had zooming, but for now simple
    setNewPoints([...newPoints, point]);
  };

  const handleFinishPolygon = async () => {
    if (newPoints.length < 3) return alert("Polygon needs at least 3 points");
    
    const width = image.width;
    const height = image.height;
    
    // Create new hotspot object
    const newHotspot = {
      map_id: mapId,
      title: 'New Hotspot',
      type: 'building',
      description: '',
      polygon: normalizePolygon(newPoints, width, height)
    };

    // Optimistic UI update
    const tempId = crypto.randomUUID();
    const optimisticHotspot = { ...newHotspot, id: tempId };
    setHotspots([...hotspots, optimisticHotspot]);
    
    // Save to DB
    const { data, error } = await supabase.from('hotspots').insert(newHotspot).select().single();

    if (error) {
      alert("Failed to create hotspot: " + error.message);
      setHotspots(prev => prev.filter(h => h.id !== tempId)); // Rollback
    } else {
      // Replace optimistic with real
      setHotspots(prev => prev.map(h => h.id === tempId ? data : h));
      setSelectedHotspotId(data.id);
    }

    setNewPoints([]);
    setIsDrawing(false);
  };

  const handleSaveHotspot = async (updated) => {
    // Optimistic
    setHotspots(prev => prev.map(h => h.id === updated.id ? updated : h));

    const { error } = await supabase.from('hotspots').update({
       title: updated.title,
       type: updated.type,
       description: updated.description
    }).eq('id', updated.id);

    if (error) {
       alert("Failed to save: " + error.message);
       // Could revert here if we tracked previous state
    }
  };

  const handleDeleteHotspot = async (id) => {
    if (!confirm("Are you sure you want to delete this hotspot?")) return;
    
    // Optimistic
    setHotspots(prev => prev.filter(h => h.id !== id));
    setSelectedHotspotId(null);

    const { error } = await supabase.from('hotspots').delete().eq('id', id);
    if (error) {
        alert("Failed to delete: " + error.message);
        // Could revert
    }
  };

  // Render
  if (loading) return <div className="flex justify-center items-center h-screen"><Spinner size="lg" /></div>;
  if (!mapData) return <div className="text-center mt-10">Map not found</div>;

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-black text-foreground">
      {/* Sidebar */}
      <div className="w-80 border-r border-gray-200 dark:border-gray-800 p-4 flex flex-col gap-4 overflow-y-auto bg-white dark:bg-zinc-900 z-10 shadow-lg">
        <div>
            <Link to="/" className="text-sm text-blue-500 hover:underline mb-2 block">← Back to Home</Link>
            <h2 className="text-xl font-bold truncate" title={mapData.name}>{mapData.name}</h2>
        </div>
        
        <div className="flex gap-2">
           <Button 
             size="sm" 
             color={isDrawing ? "danger" : "primary"} 
             variant={isDrawing ? "flat" : "solid"}
             onPress={() => { setIsDrawing(!isDrawing); setNewPoints([]); }}
             className="flex-1"
           >
             {isDrawing ? "Cancel Drawing" : "Add Hotspot"}
           </Button>
           {isDrawing && (
             <Button size="sm" color="success" onPress={handleFinishPolygon}>
               Finish
             </Button>
           )}
        </div>

        {selectedHotspotId ? (
           <HotspotEditor 
             key={selectedHotspotId}
             hotspot={hotspots.find(h => h.id === selectedHotspotId)} 
             onSave={handleSaveHotspot}
             onDelete={handleDeleteHotspot}
           />
        ) : (
          <div className="p-4 bg-gray-100 dark:bg-zinc-800 rounded text-center text-sm text-gray-500">
             {isDrawing ? "Click on the map to add points for the polygon." : "Select a hotspot on the map to edit."}
          </div>
        )}

        <div className="flex-1 overflow-auto">
          <h3 className="font-semibold text-sm text-gray-500 uppercase tracking-wider mb-2">Hotspots ({hotspots.length})</h3>
          <ul className="space-y-1">
              {hotspots.map(h => (
                  <li 
                    key={h.id} 
                    className={`p-2 rounded cursor-pointer text-sm flex justify-between items-center ${h.id === selectedHotspotId ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200 font-medium' : 'hover:bg-gray-100 dark:hover:bg-zinc-800'}`}
                    onClick={() => { setSelectedHotspotId(h.id); setIsDrawing(false); }}
                  >
                      <span>{h.title}</span>
                      <span className="text-xs opacity-70 bg-gray-200 dark:bg-gray-700 px-1 rounded">{h.type}</span>
                  </li>
              ))}
          </ul>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 bg-gray-200 dark:bg-zinc-950 overflow-auto flex items-center justify-center relative p-8">
        <div className="shadow-2xl border-4 border-white dark:border-zinc-800 rounded-lg overflow-hidden bg-white">
            {image ? (
                <Stage 
                    width={image.width} 
                    height={image.height} 
                    onMouseDown={handleStageClick}
                    ref={stageRef}
                    style={{ cursor: isDrawing ? 'crosshair' : 'default' }}
                >
                    <Layer>
                        <KonvaImage image={image} />
                        
                        {/* Draft Polygon */}
                        {newPoints.length > 0 && (
                            <>
                            <Line 
                                points={newPoints.flatMap(p => [p.x, p.y])} 
                                stroke="#10b981" 
                                strokeWidth={3} 
                                closed={false} 
                            />
                            {newPoints.map((p, i) => (
                                <Circle key={i} x={p.x} y={p.y} radius={5} fill="#10b981" stroke="white" strokeWidth={2} />
                            ))}
                            </>
                        )}

                        {/* Existing Hotspots */}
                        {hotspots.map(h => {
                            if (!h.polygon) return null;
                            const points = denormalizePolygon(h.polygon, image.width, image.height);
                            const isSelected = h.id === selectedHotspotId;
                            return (
                                <Group 
                                key={h.id}
                                onClick={(e) => {
                                    e.cancelBubble = true;
                                    setSelectedHotspotId(h.id);
                                    setIsDrawing(false);
                                }}
                                onMouseEnter={(e) => {
                                    const container = e.target.getStage().container();
                                    container.style.cursor = 'pointer';
                                }}
                                onMouseLeave={(e) => {
                                    const container = e.target.getStage().container();
                                    container.style.cursor = isDrawing ? 'crosshair' : 'default';
                                }}
                                >
                                <Line 
                                    points={points.flatMap(p => [p.x, p.y])}
                                    fill={isSelected ? "rgba(59, 130, 246, 0.4)" : "rgba(239, 68, 68, 0.2)"}
                                    stroke={isSelected ? "#3b82f6" : "#ef4444"}
                                    strokeWidth={isSelected ? 3 : 2}
                                    closed={true}
                                />
                                </Group>
                            );
                        })}
                    </Layer>
                </Stage>
            ) : (
                <div className="p-20 text-gray-400">Loading Map Image...</div>
            )}
        </div>
      </div>
    </div>
  );
};

export default MapEditorPage;
