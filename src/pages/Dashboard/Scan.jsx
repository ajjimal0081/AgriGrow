import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  UploadCloud,
  Camera,
  ScanLine,
  ImageIcon,
  X,
  Sprout,
  Clock,
} from 'lucide-react';
import GlassCard from '../../components/ui/GlassCard.jsx';
import GlassButton from '../../components/ui/GlassButton.jsx';
import LiquidIcon from '../../components/ui/LiquidIcon.jsx';
import SectionTitle from '../../components/ui/SectionTitle.jsx';


// Placeholder data — real scan history will come from the backend later
const recentScans = [
  { id: 1, crop: 'Tomato', result: 'Early Blight', date: '2 hours ago', tone: 'warn' },
  { id: 2, crop: 'Rice', result: 'Healthy', date: 'Yesterday', tone: 'good' },
  { id: 3, crop: 'Banana', result: 'Leaf Spot', date: '3 days ago', tone: 'warn' },
  { id: 4, crop: 'Chili', result: 'Healthy', date: '5 days ago', tone: 'good' },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Scan() {
  const [image, setImage] = useState(null);
const [result, setResult] = useState(null);

const [isAnalyzing, setIsAnalyzing] = useState(false);


  const [previewUrl, setPreviewUrl] = useState(null);
  const [fileName, setFileName] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);

  const handleFile = useCallback((file) => {
    setImage(file);
    if (!file || !file.type.startsWith('image/')) return;
    setFileName(file.name);
    setPreviewUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return URL.createObjectURL(file);
    });
  }, []);

  const onDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    handleFile(file);
  };

  const onBrowse = (e) => {
    const file = e.target.files?.[0];
    handleFile(file);
  };

  const clearImage = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    setFileName(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  const analyzeCrop = () => {

  setIsAnalyzing(true);

  setTimeout(() => {

    setResult({
      disease: "Early Leaf Blight",
      confidence: "97%",
      status: "Moderate",
      treatment:
        "Spray Mancozeb fungicide every 7 days. Remove infected leaves and avoid overhead irrigation.",
    });

    setIsAnalyzing(false);

  }, 2500);

};

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-col gap-6"
    >
      <motion.div variants={item}>
        <SectionTitle
          eyebrow="AI Detection"
          title="Scan Crop"
          subtitle="Upload or capture a leaf photo to check for disease."
        />
      </motion.div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        {/* Upload + preview */}
        <motion.div variants={item} className="lg:col-span-2">
          <GlassCard padding="lg">
            {!previewUrl ? (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={onDrop}
                className={[
                  'flex flex-col items-center justify-center gap-4 rounded-[24px] border-2 border-dashed px-6 py-14 text-center transition-colors',
                  isDragging
                    ? 'border-green-400 bg-green-50/60'
                    : 'border-green-200 bg-white/40',
                ].join(' ')}
              >
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <LiquidIcon icon={UploadCloud} size="lg" tone="green" />
                </motion.div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">
                    Drag & drop a leaf photo here
                  </p>
                  <p className="mt-1 text-xs text-neutral-500">
                    JPG or PNG, up to 10MB
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3">
                  <GlassButton
                    variant="primary"
                    size="md"
                    icon={ImageIcon}
                    onClick={() => inputRef.current?.click()}
                  >
                    Browse Files
                  </GlassButton>
                  <GlassButton
                    variant="glass"
                    size="md"
                    icon={Camera}
                    onClick={() => {}}
                  >
                    Use Camera
                  </GlassButton>
                </div>
                <input
                  ref={inputRef}
                  type="file"
                  accept="image/*"
                  onChange={onBrowse}
                  className="hidden"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                <div className="relative overflow-hidden rounded-[24px] bg-neutral-100">
                  <img
                    src={previewUrl}
                    alt="Selected crop preview"
                    className="max-h-96 w-full object-contain"
                  />
                  <button
                    onClick={clearImage}
                    aria-label="Remove image"
                    className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/80 text-neutral-700 backdrop-blur-md hover:bg-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
                  <p className="truncate text-xs text-neutral-500">{fileName}</p>
                  <div className="flex w-full gap-3 sm:w-auto">
                    <GlassButton
                      variant="ghost"
                      size="md"
                      onClick={() => inputRef.current?.click()}
                      className="flex-1 sm:flex-none"
                    >
                      Replace
                    </GlassButton>
                  <GlassButton
  variant="primary"
  size="md"
  icon={ScanLine}
  className="flex-1 sm:flex-none"
  onClick={() => {
    console.log("Analyze clicked");

    setResult({
      disease: "Early Blight",
      confidence: "94%",
      severity: "Medium",
      description: "Fungal disease affecting leaves.",
      treatment: [
        "Remove infected leaves",
        "Spray Mancozeb",
        "Avoid overwatering"
      ],
      prevention: [
        "Crop rotation",
        "Healthy seeds"
      ]
    });
  }}
>
  Analyze Crop
</GlassButton>
                  </div>
                  <input
                    ref={inputRef}
                    type="file"
                    accept="image/*"
                    onChange={onBrowse}
                    className="hidden"
                  />
                </div>
              </div>
            )}
          </GlassCard>
        </motion.div>

        {/* Tips / status side card */}
        <motion.div variants={item}>
          <GlassCard padding="lg" className="flex h-full flex-col gap-4">
            <div className="flex items-center gap-3">
              <LiquidIcon icon={Sprout} size="sm" tone="green" />
              <p className="text-sm font-semibold text-neutral-900">For best results</p>
            </div>
            <ul className="flex flex-col gap-3 text-sm text-neutral-500">
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                Photograph a single leaf in good natural light
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                Keep the leaf flat and fill most of the frame
              </li>
              <li className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green-400" />
                Avoid shadows or blurry, out-of-focus shots
              </li>
            </ul>
          </GlassCard>
        </motion.div>
      </div>
      {result && (
  <motion.div variants={item}>
    <GlassCard padding="lg">
      <h2 className="text-xl font-bold text-green-700">
        Disease Analysis
      </h2>

      <div className="mt-4 space-y-3">

        <p>
          <strong>Disease:</strong> {result.disease}
        </p>

        <p>
          <strong>Confidence:</strong> {result.confidence}
        </p>

        <p>
          <strong>Severity:</strong> {result.severity}
        </p>

        <p>
          <strong>Description:</strong><br />
          {result.description}
        </p>

        <div>
          <strong>Treatment:</strong>
          <ul className="list-disc ml-5 mt-2">
            {result.treatment.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <div>
          <strong>Prevention:</strong>
          <ul className="list-disc ml-5 mt-2">
            {result.prevention.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>

      </div>
    </GlassCard>
  </motion.div>

      )}
      
    </motion.section>
  );
}