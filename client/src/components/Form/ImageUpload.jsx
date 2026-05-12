import { useRef, useState } from 'react';
import { CameraIcon } from '../UI/Icons';

export default function ImageUpload({ files, onChange }) {
  const inputRef = useRef(null);
  const [drag, setDrag] = useState(false);

  function addFiles(newFiles) {
    const combined = [...files];
    for (const f of newFiles) {
      if (combined.length >= 5) break;
      if (f.type.startsWith('image/')) combined.push(f);
    }
    onChange(combined);
  }

  function removeFile(idx) {
    onChange(files.filter((_, i) => i !== idx));
  }

  function onDrop(e) {
    e.preventDefault();
    setDrag(false);
    addFiles([...e.dataTransfer.files]);
  }

  return (
    <div>
      <div
        className={`upload-zone${drag ? ' upload-zone--drag' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
        role="button"
        tabIndex={0}
        onKeyDown={e => e.key === 'Enter' && inputRef.current?.click()}
        aria-label="Upload images"
      >
        <span className="upload-zone__icon"><CameraIcon /></span>
        <span className="upload-zone__text">
          {files.length === 0 ? 'Tap to add photos' : `${files.length}/5 photo${files.length > 1 ? 's' : ''} added`}
        </span>
        <span className="upload-zone__hint">JPEG, PNG, WebP · max 10 MB each</span>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          style={{ display: 'none' }}
          onChange={e => { addFiles([...e.target.files]); e.target.value = ''; }}
        />
      </div>

      {files.length > 0 && (
        <div className="upload-previews">
          {files.map((file, i) => (
            <div key={i} className="upload-preview">
              <img src={URL.createObjectURL(file)} alt={`Preview ${i + 1}`} />
              <button
                type="button"
                className="upload-preview__rm"
                onClick={() => removeFile(i)}
                aria-label="Remove image"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
