import { useState, useEffect } from 'react';
import { Button, Input, Textarea, Select, SelectItem, Card, CardBody } from "@heroui/react";
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);

const EventCreatorPage = () => {
    const [hotspots, setHotspots] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        startTime: '',
        endTime: '',
        hotspotId: ''
    });
    const [createdEvent, setCreatedEvent] = useState(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchHotspots = async () => {
            const { data } = await supabase.from('hotspots').select('id, title, map_id, maps(name)');
            setHotspots(data || []);
        };
        fetchHotspots();
    }, []);

    const handleChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleSubmit = async () => {
        setLoading(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 1000));
        
        const mockEventId = crypto.randomUUID();
        setCreatedEvent({
            ...formData,
            id: mockEventId,
            qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${mockEventId}`
        });
        setLoading(false);
    };

    return (
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h1 className="text-2xl font-bold mb-6">Create Test Event</h1>
                <div className="space-y-4 max-w-lg">
                    <Input 
                        label="Event Title" 
                        value={formData.title} 
                        onChange={e => handleChange('title', e.target.value)} 
                    />
                    <Textarea 
                        label="Description" 
                        value={formData.description} 
                        onChange={e => handleChange('description', e.target.value)} 
                    />
                    <div className="grid grid-cols-2 gap-4">
                        <Input 
                            type="datetime-local" 
                            label="Start Time" 
                            value={formData.startTime} 
                            onChange={e => handleChange('startTime', e.target.value)} 
                        />
                        <Input 
                            type="datetime-local" 
                            label="End Time" 
                            value={formData.endTime} 
                            onChange={e => handleChange('endTime', e.target.value)} 
                        />
                    </div>
                    
                    <Select 
                        label="Select Hotspot" 
                        placeholder="Choose a location"
                        selectedKeys={formData.hotspotId ? [formData.hotspotId] : []}
                        onChange={e => handleChange('hotspotId', e.target.value)}
                    >
                        {hotspots.map(h => (
                            <SelectItem key={h.id} textValue={h.title}>
                                {h.title} ({h.maps?.name})
                            </SelectItem>
                        ))}
                    </Select>

                    <Button 
                        color="primary" 
                        size="lg" 
                        className="w-full" 
                        isLoading={loading}
                        onPress={handleSubmit}
                    >
                        Create Event & Generate QR
                    </Button>
                </div>
            </div>

            {/* Preview Section */}
            <div className="bg-surface rounded-xl p-8 border border-white/10 flex flex-col items-center justify-center gap-8">
                {createdEvent ? (
                    <div className="text-center animate-in fade-in zoom-in duration-300">
                        <h2 className="text-xl font-bold text-success mb-4">Event Created!</h2>
                        <img 
                            src={createdEvent.qrCodeUrl} 
                            alt="Event QR Code" 
                            className="w-48 h-48 rounded-lg border-4 border-white mx-auto shadow-2xl"
                        />
                        <p className="text-gray-400 mt-4 font-mono text-sm">{createdEvent.id}</p>
                        <p className="text-gray-500 text-xs mt-1">Scan to check-in (Simulator)</p>
                    </div>
                ) : (
                    <div className="text-center space-y-6 opacity-50">
                        <div className="relative w-32 h-32 mx-auto">
                            {/* App Ripple Preview */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-ping" />
                            <div className="absolute inset-0 bg-primary/10 rounded-full animate-[ping_1.5s_cubic-bezier(0,0,0.2,1)_infinite]" />
                            <div className="absolute inset-8 bg-primary rounded-full shadow-[0_0_30px_rgba(6,182,212,0.6)] flex items-center justify-center">
                                <span className="text-white font-bold text-2xl">?</span>
                            </div>
                        </div>
                        <p className="text-lg font-medium">App Visualization</p>
                        <p className="text-sm">Hotspots will pulse like this in the student app.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default EventCreatorPage;
