import { useState, useRef, useEffect } from 'react';
import { Upload, X, Download, Image as ImageIcon, RefreshCw, Trash2 } from 'lucide-react';

export default function Home() {
  const [images, setImages] = useState<string[]>([]);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [avatarSize, setAvatarSize] = useState(300);
  const [borderSize, setBorderSize] = useState(3);
  const [borderColor, setBorderColor] = useState('#ffffff');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      files.forEach(file => {
        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = (event) => {
            setImages(prev => [...prev, event.target?.result as string]);
          };
          reader.readAsDataURL(file);
        }
      });
    }
    // 重置 input 以允许再次选择相同的文件
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeImage = (index: number) => {
    setImages(prev => prev.filter((_, i) => i !== index));
  };

  const prepareImages = () => {
    let selectedImages = [...images];
    
    // 处理图片数量
    if (selectedImages.length > 9) {
      selectedImages = selectedImages.slice(0, 9);
    } else if (selectedImages.length < 9 && selectedImages.length > 0) {
      // 随机重复图片直到有9张
      while (selectedImages.length < 9) {
        const randomIndex = Math.floor(Math.random() * images.length);
        selectedImages.push(images[randomIndex]);
      }
    }
    
    // 打乱顺序
    for (let i = selectedImages.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [selectedImages[i], selectedImages[j]] = [selectedImages[j], selectedImages[i]];
    }
    
    return selectedImages;
  };

  const generateAvatar = async () => {
    if (images.length === 0) return;
    
    const selectedImages = prepareImages();
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = avatarSize;
    canvas.height = avatarSize;
    
    const gridSize = 3;
    const cellSize = avatarSize / gridSize;
    const effectiveCellSize = cellSize - borderSize * 2;
    
    // 加载所有图片
    const imagePromises = selectedImages.map(src => {
      return new Promise<HTMLImageElement>((resolve) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.src = src;
      });
    });
    
    const loadedImages = await Promise.all(imagePromises);
    
    // 绘制九宫格
    loadedImages.forEach((img, index) => {
      const row = Math.floor(index / gridSize);
      const col = index % gridSize;
      
      const x = col * cellSize + borderSize;
      const y = row * cellSize + borderSize;
      
      // 绘制背景
      ctx.fillStyle = borderColor;
      ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
      
      // 裁剪并绘制图片
      const imgSize = Math.min(img.width, img.height);
      const imgX = (img.width - imgSize) / 2;
      const imgY = (img.height - imgSize) / 2;
      
      ctx.drawImage(img, imgX, imgY, imgSize, imgSize, x, y, effectiveCellSize, effectiveCellSize);
    });
    
    setResultImage(canvas.toDataURL('image/png'));
  };

  const downloadAvatar = () => {
    if (!resultImage) return;
    
    const link = document.createElement('a');
    link.download = 'group-avatar.png';
    link.href = resultImage;
    link.click();
  };

  useEffect(() => {
    if (images.length > 0) {
      generateAvatar();
    } else {
      setResultImage(null);
    }
  }, [images, avatarSize, borderSize, borderColor]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-6 md:p-10">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent mb-2">
            九宫格头像生成器
          </h1>
          <p className="text-gray-600 text-lg">上传图片，一键生成类似微信聊群的九宫格头像</p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-xl shadow-indigo-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <ImageIcon className="text-indigo-500 w-6 h-6" />
                上传图片
              </h2>
              
              <div 
                className="border-2 border-dashed border-indigo-300 rounded-xl p-8 text-center hover:border-indigo-500 transition-colors cursor-pointer bg-gradient-to-br from-indigo-50 to-purple-50"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="w-12 h-12 text-indigo-400 mx-auto mb-3" />
                <p className="text-gray-700 font-medium">点击或拖拽上传图片</p>
                <p className="text-gray-500 text-sm mt-1">最多上传9张，支持 JPG/PNG</p>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>

              {images.length > 0 && (
                <div className="mt-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-gray-700">已上传 {images.length} 张</h3>
                    <button 
                      onClick={() => setImages([])}
                      className="text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      清空全部
                    </button>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
                    {images.map((src, index) => (
                      <div key={index} className="relative group">
                        <img 
                          src={src} 
                          alt={`Uploaded ${index + 1}`}
                          className="w-full aspect-square object-cover rounded-lg border-2 border-gray-200"
                        />
                        <button
                          onClick={() => removeImage(index)}
                          className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="bg-white rounded-2xl p-6 shadow-xl shadow-indigo-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <RefreshCw className="text-indigo-500 w-6 h-6" />
                调整参数
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    头像尺寸: {avatarSize}px
                  </label>
                  <input
                    type="range"
                    min="100"
                    max="800"
                    value={avatarSize}
                    onChange={(e) => setAvatarSize(Number(e.target.value))}
                    className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    边框宽度: {borderSize}px
                  </label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={borderSize}
                    onChange={(e) => setBorderSize(Number(e.target.value))}
                    className="w-full h-2 bg-indigo-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    边框颜色
                  </label>
                  <div className="flex gap-2">
                    <input
                      type="color"
                      value={borderColor}
                      onChange={(e) => setBorderColor(e.target.value)}
                      className="w-12 h-10 rounded cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={borderColor}
                      onChange={(e) => setBorderColor(e.target.value)}
                      className="flex-1 px-3 py-2 border rounded-lg"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-xl shadow-indigo-100">
              <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
                <ImageIcon className="text-orange-500 w-6 h-6" />
                预览结果
              </h2>
              
              <div className="flex justify-center items-center min-h-[350px] bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-8">
                {resultImage ? (
                  <img 
                    src={resultImage}
                    alt="Generated avatar"
                    className="rounded-xl shadow-lg"
                    style={{ maxWidth: '100%', maxHeight: '350px' }}
                  />
                ) : (
                  <div className="text-center text-gray-500">
                    <ImageIcon className="w-16 h-16 mx-auto mb-3 opacity-50" />
                    <p>上传图片后会自动生成</p>
                  </div>
                )}
              </div>
              
              <canvas ref={canvasRef} className="hidden" />
              
              {resultImage && (
                <button
                  onClick={downloadAvatar}
                  className="w-full mt-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold py-3 px-6 rounded-xl hover:from-indigo-600 hover:to-purple-600 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  下载头像
                </button>
              )}
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
              <h3 className="font-bold text-lg mb-3">使用说明</h3>
              <ul className="space-y-2 text-sm text-blue-100">
                <li className="flex items-start gap-2">
                  <span className="text-blue-200">•</span>
                  <span>上传1-9张头像图片</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-200">•</span>
                  <span>不足9张时会自动随机重复</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-200">•</span>
                  <span>超过9张时只取前9张</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-200">•</span>
                  <span>可调整尺寸、边框和颜色</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
