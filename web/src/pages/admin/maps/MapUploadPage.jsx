import { useState, useRef } from 'react';
import { Button, Input, Spinner } from "@heroui/react";
import Cropper from "react-perspective-cropper";
import { getAuth } from "firebase/auth";

const MapUploadPage = () => {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const cropperRef = useRef();

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) {
      setFile(selected);
      const objectUrl = URL.createObjectURL(selected);
      setPreview(objectUrl);
    }
  };

  const handleUpload = async () => {
    if (!cropperRef.current) return;
    setLoading(true);

    try {
      // 1. Get cropped image as blob
      const blob = await cropperRef.current.done({ preview: false }); 
      
      // 2. Convert to Base64 (simplest for serverless function, though FormData is better for large files)
      // Vercel functions have body size limits (4.5MB). For larger files, we should use Signed URLs.
      // For now, let's try Base64.
      const reader = new FileReader();
      reader.readAsDataURL(blob);
      reader.onloadend = async () => {
        const base64data = reader.result.split(',')[1];
        
        // 3. Get Auth Token
        const auth = getAuth();
        const user = auth.currentUser;
        if (!user) {
          alert("You must be logged in!");
          setLoading(false);
          return;
        }
        const token = await user.getIdToken();

        // 4. Send to API
        const response = await fetch('/api/maps/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            idToken: token,
            fileBase64: base64data,
            fileName: file.name,
            contentType: file.type
          })
        });

        if (!response.ok) {
          const err = await response.json();
          throw new Error(err.error || 'Upload failed');
        }

        const data = await response.json();
        alert(`Map uploaded! ID: ${data.map?.id}`);
        // Navigate to edit page (TODO)
      };

    } catch (err) {
      console.error(err);
      alert("Error uploading map: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen p-4 gap-4 bg-background text-foreground">
      <h1 className="text-2xl font-bold">Upload Campus Map</h1>
      
      {!file ? (
        <div className="flex-1 flex items-center justify-center border-2 border-dashed border-gray-600 rounded-lg">
           <input 
             type="file" 
             accept="image/*" 
             onChange={handleFileChange} 
             className="block w-full text-sm text-slate-500
               file:mr-4 file:py-2 file:px-4
               file:rounded-full file:border-0
               file:text-sm file:font-semibold
               file:bg-violet-50 file:text-violet-700
               hover:file:bg-violet-100"
           />
        </div>
      ) : (
        <div className="flex-1 relative border border-gray-700 rounded-lg overflow-hidden bg-black">
          <Cropper
            ref={cropperRef}
            image={preview}
            onChange={(cx) => console.log(cx)}
            dragCrop={true}
          />
        </div>
      )}

      <div className="flex gap-2 justify-end">
        {file && (
          <>
             <Button variant="flat" color="danger" onPress={() => { setFile(null); setPreview(null); }}>
               Cancel
             </Button>
             <Button color="primary" isLoading={loading} onPress={handleUpload}>
               Upload & Crop
             </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default MapUploadPage;
