import React, { useState, useEffect, useRef } from "react";

export default function SitePhotos({ projectId, projectTitle }) {
    const [photos, setPhotos] = useState([]);
    const [isDragging, setIsDragging] = useState(false);
    const [selectedPhotoIndex, setSelectedPhotoIndex] = useState(null);
    const [uploadError, setUploadError] = useState("");
    const fileInputRef = useRef(null);

    const storageKey = `project_site_photos_${projectId}`;

    // Load photos from localStorage when projectId changes
    useEffect(() => {
        try {
            const savedPhotos = localStorage.getItem(storageKey);
            if (savedPhotos) {
                setPhotos(JSON.parse(savedPhotos));
            } else {
                setPhotos([]);
            }
        } catch (err) {
            console.error("Error reading photos from localStorage:", err);
            setPhotos([]);
        }
        setUploadError("");
    }, [projectId, storageKey]);

    // Save photos to localStorage whenever photos list changes
    const updateAndSavePhotos = (newPhotos) => {
        setPhotos(newPhotos);
        try {
            localStorage.setItem(storageKey, JSON.stringify(newPhotos));
        } catch (err) {
            console.warn("Storage quota exceeded or error saving to localStorage:", err);
            setUploadError("Note: Storage limit reached for browser localStorage. Some photos may not persist after page refresh, but are visible in the current session.");
        }
    };

    const handleFileProcessing = (files) => {
        if (!files || files.length === 0) return;
        setUploadError("");

        const newPhotosList = [];
        const fileList = Array.from(files);

        let processedCount = 0;
        fileList.forEach(file => {
            if (!file.type.startsWith("image/")) {
                setUploadError("Only image files (JPG, PNG, WEBP, etc.) are allowed.");
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                const photoObj = {
                    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
                    name: file.name,
                    size: formatFileSize(file.size),
                    dataUrl: e.target.result,
                    timestamp: new Date().toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit"
                    })
                };
                newPhotosList.push(photoObj);
                processedCount++;

                if (processedCount === fileList.length) {
                    updateAndSavePhotos([...photos, ...newPhotosList]);
                }
            };
            reader.readAsDataURL(file);
        });
    };

    const handleDrop = (e) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            handleFileProcessing(e.dataTransfer.files);
        }
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDeletePhoto = (photoId, e) => {
        e.stopPropagation();
        const updated = photos.filter(p => p.id !== photoId);
        updateAndSavePhotos(updated);
        if (selectedPhotoIndex !== null) {
            setSelectedPhotoIndex(null);
        }
    };

    const formatFileSize = (bytes) => {
        if (bytes < 1024) return bytes + " B";
        else if (bytes < 1048576) return (bytes / 1024).toFixed(1) + " KB";
        else return (bytes / 1048576).toFixed(1) + " MB";
    };

    const handlePrev = (e) => {
        e.stopPropagation();
        if (selectedPhotoIndex > 0) {
            setSelectedPhotoIndex(selectedPhotoIndex - 1);
        } else {
            setSelectedPhotoIndex(photos.length - 1);
        }
    };

    const handleNext = (e) => {
        e.stopPropagation();
        if (selectedPhotoIndex < photos.length - 1) {
            setSelectedPhotoIndex(selectedPhotoIndex + 1);
        } else {
            setSelectedPhotoIndex(0);
        }
    };

    return (
        <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 mt-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-amber-50 rounded-lg">
                        <svg className="w-5 h-5 text-amber-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800">Site Photos & Progress Gallery</h2>
                        <p className="text-xs text-slate-500">
                            {photos.length} {photos.length === 1 ? "photo" : "photos"} uploaded for {projectTitle}
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <input
                        type="file"
                        ref={fileInputRef}
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                            handleFileProcessing(e.target.files);
                            e.target.value = "";
                        }}
                    />
                    <button
                        onClick={() => fileInputRef.current && fileInputRef.current.click()}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-xl shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                        Upload Photos
                    </button>
                    {photos.length > 0 && (
                        <button
                            onClick={() => {
                                if (window.confirm("Are you sure you want to remove all uploaded photos for this project?")) {
                                    updateAndSavePhotos([]);
                                }
                            }}
                            className="text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1.5 rounded-lg hover:bg-red-50 transition"
                        >
                            Clear All
                        </button>
                    )}
                </div>
            </div>

            {uploadError && (
                <div className="mb-4 p-3 bg-amber-50 text-amber-800 rounded-xl text-xs flex items-center gap-2 border border-amber-200">
                    <svg className="w-4 h-4 text-amber-600 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                    </svg>
                    <span>{uploadError}</span>
                </div>
            )}

            {/* Drag and Drop Upload Zone */}
            <div
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current && fileInputRef.current.click()}
                className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all duration-200 ${
                    isDragging
                        ? "border-indigo-500 bg-indigo-50/60 scale-[1.005]"
                        : "border-slate-200 hover:border-indigo-400 bg-slate-50/60 hover:bg-slate-50"
                }`}
            >
                <div className="max-w-md mx-auto flex flex-col items-center">
                    <div className="w-12 h-12 mb-3 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                    <p className="text-sm font-semibold text-slate-700">
                        Drop site photos here, or <span className="text-indigo-600 underline">browse files</span>
                    </p>
                    <p className="text-xs text-slate-400 mt-1">
                        Supports JPEG, PNG, WEBP, HEIC • Site photos will also be added by the manager later
                    </p>
                </div>
            </div>

            {/* Photos Grid */}
            {photos.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 mt-6">
                    {photos.map((photo, index) => (
                        <div
                            key={photo.id}
                            onClick={() => setSelectedPhotoIndex(index)}
                            className="group relative bg-slate-900 rounded-xl overflow-hidden aspect-video sm:aspect-square border border-slate-200 shadow-sm cursor-pointer hover:shadow-md transition-all"
                        >
                            <img
                                src={photo.dataUrl}
                                alt={photo.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            {/* Overlay on hover */}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2.5">
                                <div className="flex justify-end">
                                    <button
                                        onClick={(e) => handleDeletePhoto(photo.id, e)}
                                        title="Delete photo"
                                        className="p-1.5 bg-red-600/90 hover:bg-red-600 text-white rounded-lg transition"
                                    >
                                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                        </svg>
                                    </button>
                                </div>
                                <div>
                                    <p className="text-xs text-white font-medium truncate">{photo.name}</p>
                                    <p className="text-[10px] text-slate-300">{photo.size} • {photo.timestamp}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs text-slate-500">
                    <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                        Status: Site photos pending from manager. Upload ready for progress documentation.
                    </span>
                    <span className="font-medium text-slate-400">0 Photos uploaded</span>
                </div>
            )}

            {/* Lightbox Modal */}
            {selectedPhotoIndex !== null && photos[selectedPhotoIndex] && (
                <div
                    className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
                    onClick={() => setSelectedPhotoIndex(null)}
                >
                    <div
                        className="relative max-w-4xl max-h-[90vh] flex flex-col items-center bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-slate-800"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Header bar */}
                        <div className="w-full flex items-center justify-between px-4 py-3 bg-slate-900/90 border-b border-slate-800 text-white text-sm">
                            <div className="flex items-center gap-2 truncate pr-4">
                                <span className="font-medium truncate">{photos[selectedPhotoIndex].name}</span>
                                <span className="text-xs text-slate-400">({selectedPhotoIndex + 1} of {photos.length})</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href={photos[selectedPhotoIndex].dataUrl}
                                    download={photos[selectedPhotoIndex].name}
                                    className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition"
                                    title="Download image"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                                    </svg>
                                </a>
                                <button
                                    onClick={() => setSelectedPhotoIndex(null)}
                                    className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg transition"
                                    title="Close preview"
                                >
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                </button>
                            </div>
                        </div>

                        {/* Image view */}
                        <div className="relative flex items-center justify-center p-2 bg-black/60 max-h-[75vh] w-full">
                            <img
                                src={photos[selectedPhotoIndex].dataUrl}
                                alt={photos[selectedPhotoIndex].name}
                                className="max-h-[70vh] max-w-full object-contain rounded-lg"
                            />

                            {photos.length > 1 && (
                                <>
                                    <button
                                        onClick={handlePrev}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full transition shadow-lg"
                                        title="Previous"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                        </svg>
                                    </button>
                                    <button
                                        onClick={handleNext}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-slate-900/80 hover:bg-slate-900 text-white rounded-full transition shadow-lg"
                                        title="Next"
                                    >
                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Footer Info */}
                        <div className="w-full px-4 py-2 bg-slate-900 text-xs text-slate-400 flex items-center justify-between border-t border-slate-800">
                            <span>Uploaded: {photos[selectedPhotoIndex].timestamp}</span>
                            <span>Size: {photos[selectedPhotoIndex].size}</span>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}
