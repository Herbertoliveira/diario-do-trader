import React, { useRef, useState } from 'react';
import { Upload, X, Image as ImageIcon, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import './ImageUpload.css';

interface ImageUploadProps {
  images: string[];
  onImagesChange: (images: string[]) => void;
  maxImages?: number;
}

const ImageUpload: React.FC<ImageUploadProps> = ({ 
  images, 
  onImagesChange, 
  maxImages = 3 
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  const handleFileSelect = (files: FileList | null) => {
    if (!files) return;

    const newImages: string[] = [];
    const remainingSlots = maxImages - images.length;

    for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
      const file = files[i];
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        continue;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        continue;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        newImages.push(result);
        
        if (newImages.length === Math.min(files.length, remainingSlots)) {
          onImagesChange([...images, ...newImages]);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    handleFileSelect(e.dataTransfer.files);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const removeImage = (index: number) => {
    const newImages = images.filter((_, i) => i !== index);
    onImagesChange(newImages);
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const openPreview = (image: string) => {
    setPreviewImage(image);
  };

  const closePreview = () => {
    setPreviewImage(null);
  };

  return (
    <div className="image-upload-container">
      <div className="image-upload-header">
        <h4>
          <ImageIcon size={16} />
          Prints do Gráfico
        </h4>
        <span className="image-count">
          {images.length}/{maxImages}
        </span>
      </div>

      <div
        className={`image-drop-zone ${isDragOver ? 'drag-over' : ''} ${images.length >= maxImages ? 'disabled' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={images.length < maxImages ? openFileDialog : undefined}
      >
        {images.length === 0 ? (
          <div className="drop-zone-content">
            <Upload size={32} />
            <p>Arraste imagens aqui ou clique para selecionar</p>
            <small>Máximo {maxImages} imagens, até 5MB cada</small>
          </div>
        ) : (
          <div className="images-grid">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="image-preview"
              >
                <img src={image} alt={`Print ${index + 1}`} />
                <div className="image-overlay">
                  <button
                    className="preview-btn"
                    onClick={() => openPreview(image)}
                  >
                    <Eye size={16} />
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => removeImage(index)}
                  >
                    <X size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
            
            {images.length < maxImages && (
              <div className="add-more-btn" onClick={openFileDialog}>
                <Upload size={24} />
                <span>Adicionar mais</span>
              </div>
            )}
          </div>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => handleFileSelect(e.target.files)}
        style={{ display: 'none' }}
      />

      <AnimatePresence>
        {previewImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="image-preview-modal"
            onClick={closePreview}
          >
            <div className="preview-content" onClick={(e) => e.stopPropagation()}>
              <button className="close-preview" onClick={closePreview}>
                <X size={24} />
              </button>
              <img src={previewImage} alt="Preview" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ImageUpload;
