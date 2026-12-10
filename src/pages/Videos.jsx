import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { getAssetPath } from '../utils/assets';

const videoData = [
    {
        id: 19,
        title: "ÇEF TALENT — loyihamizning navbatdagi soni!",
        date: "2026-12-09T14:00:00",
        duration: "07:37",
        thumbnail: "/images/chef.jpg",
        video: "/images/chef.mp4",
        views: "1.2k"
    },
    {
        id: 18,
        title: "Respublikamizdagi barça Prezident maktablarida I semestr yakuni munosabati bilan imtihon jarayonlariga start berildi.",
        date: "2026-12-09T10:00:00",
        duration: "00:34",
        thumbnail: "/images/imtihonlar2.jpg",
        video: "/images/imtihonlar.mp4",
        views: "1.5k"
    },
    {
        id: 17,
        title: "Termiz şahridagi Prezident maktabida Yangi yil şukuhi!",
        date: "2026-12-08T12:00:00",
        duration: "00:43",
        thumbnail: "/images/obloshka.jpg",
        video: "/images/yangi_yil_01.mp4",
        views: "1.8k"
    },
    {
        id: 13,
        title: "Ilm, innovatsiya va hamkorlik: Prezident maktabi Denov institutiga tashrif buyurdi",
        date: "2026-11-23T10:00:00",
        duration: "00:58",
        thumbnail: "/images/roadshow_00.jpg",
        video: "/images/roadshow_video.mp4",
        views: "1.6k"
    },
    {
        id: 14,
        title: "18-noyabr — O‘zbekiston Respublikasi Davlat bayrog‘i qabul qilingan kun!",
        date: "2026-11-18T10:00:00",
        duration: "02:47",
        thumbnail: "/images/bayroq00.jpg",
        video: "/images/bayroq.mp4",
        views: "1.9k"
    },
    {
        id: 15,
        title: "Davlat bayrog‘i kuni munosabati bilan harbiy orkestr bayram konserti",
        date: "2026-11-18T11:00:00",
        duration: "01:54",
        thumbnail: "/images/bayroq00.jpg",
        video: "/images/bayroq2.mp4",
        views: "1.4k"
    },
    {
        id: 16,
        title: "Harbiy texnika va qurol-aslahalar ko‘rgazmasi",
        date: "2026-11-18T11:30:00",
        duration: "00:09",
        thumbnail: "/images/bayroq3.jpg",
        video: "/images/bayroq4.mp4",
        views: "1.1k"
    },
    {
        id: 11,
        title: "Prezident maktablari tarixida ilk mukofot",
        date: "2026-11-11T10:00:00",
        duration: "01:30",
        thumbnail: "/images/prezident_mukofot.png",
        video: "/images/video6.mp4",
        views: "1.5k"
    },
    {
        id: 12,
        title: "Prezident maktabi — bilim, tarbiya, ma’naviyat maskanidir!",
        date: "2026-10-29T10:00:00",
        duration: "02:25",
        thumbnail: "/images/maktab.jpg",
        video: "/images/maktabim.mp4",
        views: "1.3k"
    },
    {
        id: 10,
        title: "Termiz garnizoni harbiy xizmatçisi bilan “Uç avlod uçraşuvi” tadbiri bölib ötdi",
        date: "2026-10-13T10:00:00",
        duration: "02:10",
        thumbnail: "/images/school.jpg",
        video: "/images/video5.mp4",
        views: "1.4k"
    },
    {
        id: 9,
        title: "“Rahbar kubogi” sport musobaqasining Surxondaryo viloyati bosqiçi bölib ötdi",
        date: "2026-10-13T09:00:00",
        duration: "01:45",
        thumbnail: "/images/school.jpg",
        video: "/images/video4.mp4",
        views: "1.1k"
    },
    {
        id: 8,
        title: "Çavondozlik mahorat maktabi bilan hamkorlik",
        date: "2026-09-11T10:00:00",
        duration: "01:30",
        thumbnail: "/images/ot_0.jpg",
        video: "/images/video3.mp4",
        views: "1.2k"
    },
    {
        id: 7,
        title: "Ustozga ehtirom-millatga ehtirom",
        date: "2026-10-01T09:00:00",
        duration: "01:52",
        thumbnail: "/images/01.jpg",
        video: "/images/ustozlar_bayrami.mp4",
        views: "2.5k"
    },
    {
        id: 6,
        title: "Mustaqillik buyuk neʼmat va erkinlikdir",
        date: "2026-08-20T12:00:00",
        duration: "02:15",
        thumbnail: "/images/reklama.jpg",
        video: "/images/video2.mp4",
        views: "1.8k"
    },
    {
        id: 1,
        title: "Prezident maktabida Navröz şodiyonasi",
        date: "2026-04-21T10:30:00",
        duration: "03:45",
        thumbnail: "/images/01.jpg",
        views: "1.2k"
    },
    {
        id: 2,
        title: "Xalqaro matematika olimpiadasi ğoliblari taqdirlandi",
        date: "2026-04-18T14:20:00",
        duration: "05:12",
        thumbnail: "/images/02.jpg",
        views: "850"
    },
    {
        id: 3,
        title: "Maktabimizda 'Zakovat' intellektual öyini final bosqiçi",
        date: "2026-04-15T09:00:00",
        duration: "12:30",
        thumbnail: "/images/03.jpg",
        views: "2.1k"
    },
    {
        id: 4,
        title: "Ingliz tili haftaligi doirasida taşkil etilgan tadbirlar",
        date: "2026-04-10T16:45:00",
        duration: "04:20",
        thumbnail: "/images/04.jpg",
        views: "640"
    },
    {
        id: 5,
        title: "Sport musobaqalari: Futbol böyiça maktab birinçiligi",
        date: "2026-04-05T11:15:00",
        duration: "08:15",
        thumbnail: "/images/01.jpg",
        views: "1.5k"
    }
];

export default function Videos() {
    const [selectedVideo, setSelectedVideo] = useState(null);

    // Sort videos by date (newest first)
    const sortedVideos = [...videoData].sort((a, b) => new Date(b.date) - new Date(a.date));

    const formatDate = (dateStr) => {
        const options = { year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateStr).toLocaleDateString('uz-UZ', options);
    };

    return (
        <main className="pt-[160px] pb-12 max-w-7xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row gap-8">
                {/* Main Content */}
                <div className="flex-1 space-y-8">
                    <div className="border-b-2 border-slate-200 pb-4">
                        <h1 className="text-3xl font-black text-[#004c91] uppercase tracking-tight">Videolar</h1>
                        <p className="text-slate-500 mt-2">Maktab hayotiga oid eng sönggi video lavhalar.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {sortedVideos.map((video) => (
                            <div 
                                key={video.id} 
                                onClick={() => setSelectedVideo(video)}
                                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all group border border-slate-100 cursor-pointer"
                            >
                                <div className="relative aspect-video bg-slate-200">
                                    <img 
                                        src={getAssetPath(video.thumbnail)} 
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                                        alt={video.title} 
                                    />
                                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                                        <div className="w-16 h-16 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center opacity-90 group-hover:opacity-100 transition-opacity scale-90 group-hover:scale-105 shadow-lg">
                                            <span className="material-symbols-outlined text-white text-4xl filled">play_arrow</span>
                                        </div>
                                    </div>
                                    <div className="absolute bottom-3 right-3 px-2 py-1 bg-black/70 text-white text-[11px] font-bold rounded">
                                        {video.duration}
                                    </div>
                                </div>
                                <div className="p-5 space-y-3">
                                    <h3 className="font-bold text-lg text-slate-800 line-clamp-2 group-hover:text-[#0088cc] transition-colors leading-snug">
                                        {video.title}
                                    </h3>
                                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[16px]">calendar_today</span>
                                            {formatDate(video.date)}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <span className="material-symbols-outlined text-[16px]">visibility</span>
                                            {video.views} körildi
                                        </span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar */}
                <div className="hidden lg:block shrink-0">
                    <Sidebar />
                </div>
            </div>

            {/* Video Modal Player */}
            {selectedVideo && (
                <div 
                    className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[300] flex items-center justify-center p-4 md:p-8 animate-fade-in"
                    onClick={() => setSelectedVideo(null)}
                >
                    <div 
                        className="bg-slate-900 rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl border border-white/10 relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-4 bg-slate-900/90 border-b border-white/10 text-white">
                            <h3 className="font-bold text-base md:text-lg text-slate-100 pr-4 line-clamp-1">
                                {selectedVideo.title}
                            </h3>
                            <button 
                                onClick={() => setSelectedVideo(null)}
                                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white flex items-center justify-center transition-all cursor-pointer border border-white/10"
                                aria-label="Yopiş"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="relative aspect-video bg-black flex items-center justify-center">
                            {selectedVideo.video ? (
                                <video 
                                    controls 
                                    autoPlay 
                                    playsInline
                                    poster={getAssetPath(selectedVideo.thumbnail)}
                                    className="w-full h-full object-contain"
                                >
                                    <source src={getAssetPath(selectedVideo.video)} type="video/mp4" />
                                    Brauzeringiz videoni qöllab-quvvatlamaydi.
                                </video>
                            ) : (
                                <div className="text-center p-8 text-slate-400 space-y-3">
                                    <span className="material-symbols-outlined text-5xl text-slate-500">movie_off</span>
                                    <p className="text-sm">Uşbu video lavha tez orada taqdim etiladi.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}
