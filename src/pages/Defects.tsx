import { useState, useCallback, useRef, useEffect } from "react";
import { Upload, Camera, AlertTriangle, CheckCircle, XCircle, Loader2, Image as ImageIcon } from "lucide-react";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

interface Detection {
  class: string;
  confidence: number;
  bbox: number[];
}

interface DetectionResult {
  success: boolean;
  detections: Detection[];
  total_defects: number;
  timestamp: string;
}

const Defects = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<DetectionResult | null>(null);
  const { toast } = useToast();
  const imageRef = useRef<HTMLImageElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Draw detections
  useEffect(() => {
    if (results && imageRef.current && canvasRef.current) {
      const img = imageRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');

      if (ctx) {
        // Set canvas dimensions to match image natural size
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;

        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw boxes
        results.detections.forEach(detection => {
          const [x1, y1, x2, y2] = detection.bbox;
          const width = x2 - x1;
          const height = y2 - y1;

          // Draw box
          ctx.strokeStyle = '#ef4444'; // Red color
          ctx.lineWidth = Math.max(2, canvas.width / 200); // Scale line width
          ctx.strokeRect(x1, y1, width, height);

          // Draw label background
          ctx.fillStyle = 'rgba(239, 68, 68, 0.8)';
          const text = `${detection.class} ${(detection.confidence * 100).toFixed(0)}%`;
          const fontSize = Math.max(12, canvas.width / 50);
          ctx.font = `bold ${fontSize}px Inter, sans-serif`;

          const textMetrics = ctx.measureText(text);
          const textWidth = textMetrics.width;
          const textHeight = fontSize * 1.2;

          ctx.fillRect(x1, y1 - textHeight, textWidth + 10, textHeight);

          // Draw label text
          ctx.fillStyle = '#ffffff';
          ctx.fillText(text, x1 + 5, y1 - (textHeight * 0.25));
        });
      }
    }
  }, [results, selectedImage]);

  const handleImageSelect = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 10MB",
          variant: "destructive",
        });
        return;
      }

      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
      setResults(null);
    }
  }, [toast]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const syntheticEvent = {
        target: { files: [file] }
      } as unknown as React.ChangeEvent<HTMLInputElement>;
      handleImageSelect(syntheticEvent);
    }
  }, [handleImageSelect]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  const analyzeImage = async () => {
    if (!imageFile) {
      toast({
        title: "No image selected",
        description: "Please select an image first",
        variant: "destructive",
      });
      return;
    }

    setIsAnalyzing(true);
    // Clear previous results immediately
    setResults(null);
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d');
      if (ctx) ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    }

    try {
      const formData = new FormData();
      formData.append('image', imageFile);

      const response = await fetch('http://localhost:8000/api/detect-defects/', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        },
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Detection failed: ${response.status} ${response.statusText}`);
      }

      const data: DetectionResult = await response.json();
      setResults(data);

      toast({
        title: "Analysis Complete",
        description: `Found ${data.total_defects} defect(s)`,
      });
    } catch (error) {
      console.error("Analysis Error:", error);
      toast({
        title: "Analysis Failed",
        description: error instanceof Error ? error.message : "Please try again",
        variant: "destructive",
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const getSeverityColor = (defectCount: number) => {
    if (defectCount === 0) return "text-primary";
    if (defectCount <= 2) return "text-accent";
    return "text-destructive";
  };

  const getSeverityBg = (defectCount: number) => {
    if (defectCount === 0) return "bg-primary/20";
    if (defectCount <= 2) return "bg-accent/20";
    return "bg-destructive/20";
  };

  return (
    <div className="min-h-screen flex bg-background">
      <DashboardSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <DashboardHeader />

        <main className="flex-1 overflow-auto p-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl font-bold mb-2">Panel Defect Detection</h1>
              <p className="text-muted-foreground">
                Upload a solar panel image to detect defects using AI-powered YOLO model
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Upload Section */}
              <div className="space-y-6">
                <div className="glass rounded-2xl p-6">
                  <h2 className="text-xl font-semibold mb-4">Upload Image</h2>

                  {!selectedImage ? (
                    <div
                      onDrop={handleDrop}
                      onDragOver={handleDragOver}
                      className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-primary transition-colors cursor-pointer"
                      onClick={() => document.getElementById('file-input')?.click()}
                    >
                      <Upload className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-lg font-medium mb-2">Drop image here or click to upload</p>
                      <p className="text-sm text-muted-foreground">
                        Supports JPG, PNG (Max 10MB)
                      </p>
                      <input
                        id="file-input"
                        type="file"
                        accept="image/*"
                        onChange={handleImageSelect}
                        className="hidden"
                      />
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="relative rounded-xl overflow-hidden bg-secondary">
                        <img
                          ref={imageRef}
                          src={selectedImage}
                          alt="Selected panel"
                          className="w-full h-auto block"
                          onLoad={() => {
                            if (canvasRef.current) {
                              // Reset canvas size on new image load logic if needed
                              // But useEffect handles drawing, this is just for safety
                              const canvas = canvasRef.current;
                              const img = imageRef.current;
                              if (img) {
                                canvas.width = img.naturalWidth;
                                canvas.height = img.naturalHeight;
                              }
                            }
                          }}
                        />
                        <canvas
                          ref={canvasRef}
                          className="absolute top-0 left-0 w-full h-full pointer-events-none"
                        />
                      </div>

                      <div className="flex gap-3">
                        <Button
                          onClick={analyzeImage}
                          disabled={isAnalyzing}
                          className="flex-1"
                          variant="solar"
                        >
                          {isAnalyzing ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Analyzing...
                            </>
                          ) : (
                            <>
                              <Camera className="h-4 w-4 mr-2" />
                              Analyze Defects
                            </>
                          )}
                        </Button>

                        <Button
                          onClick={() => {
                            setSelectedImage(null);
                            setImageFile(null);
                            setResults(null);
                          }}
                          variant="outline"
                        >
                          Clear
                        </Button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Quick Stats */}
                {results && (
                  <div className="glass rounded-2xl p-6">
                    <h3 className="text-lg font-semibold mb-4">Detection Summary</h3>
                    <div className={`flex items-center justify-between p-4 rounded-xl ${getSeverityBg(results.total_defects)}`}>
                      <div className="flex items-center gap-3">
                        {results.total_defects === 0 ? (
                          <CheckCircle className="h-8 w-8 text-primary" />
                        ) : results.total_defects <= 2 ? (
                          <AlertTriangle className="h-8 w-8 text-accent" />
                        ) : (
                          <XCircle className="h-8 w-8 text-destructive" />
                        )}
                        <div>
                          <p className="text-sm text-muted-foreground">Total Defects</p>
                          <p className={`text-2xl font-bold ${getSeverityColor(results.total_defects)}`}>
                            {results.total_defects}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className={`font-semibold ${getSeverityColor(results.total_defects)}`}>
                          {results.total_defects === 0 ? "Clean" : results.total_defects <= 2 ? "Minor Issues" : "Critical"}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Results Section */}
              <div className="glass rounded-2xl p-6">
                <h2 className="text-xl font-semibold mb-4">Detection Results</h2>

                {!results ? (
                  <div className="text-center py-12">
                    <ImageIcon className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
                    <p className="text-muted-foreground">
                      Upload and analyze an image to see defect detection results
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {results.detections.length === 0 ? (
                      <div className="text-center py-8">
                        <CheckCircle className="h-16 w-16 mx-auto mb-4 text-primary" />
                        <p className="text-lg font-semibold text-primary">No Defects Detected!</p>
                        <p className="text-sm text-muted-foreground mt-2">
                          The solar panel appears to be in good condition
                        </p>
                      </div>
                    ) : (
                      results.detections.map((detection, index) => (
                        <div
                          key={index}
                          className="border border-border rounded-xl p-4 hover:bg-secondary/50 transition-colors"
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <AlertTriangle className="h-5 w-5 text-accent" />
                                <h3 className="font-semibold capitalize">{detection.class}</h3>
                              </div>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm text-muted-foreground">Confidence:</span>
                                  <span className="text-sm font-medium">
                                    {(detection.confidence * 100).toFixed(1)}%
                                  </span>
                                </div>
                                <div className="w-full bg-secondary rounded-full h-2">
                                  <div
                                    className="h-2 rounded-full gradient-solar"
                                    style={{ width: `${detection.confidence * 100}%` }}
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Defects;
