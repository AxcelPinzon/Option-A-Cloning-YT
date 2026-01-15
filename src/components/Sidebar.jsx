import { HiChevronRight } from "react-icons/hi";

const videos = [
  {
    id: 1,
    thumbnail: "/pic1.png",
    title: "Chris Brown - Loyal (Official Video) ft. Lil Wayne, Tyga",
    channel: "Chris Brown",
    meta: "1.5B views • 11 years ago",
  },
  {
    id: 2,
    thumbnail: "/pic2.png",
    title: "Chris Brown - With You (Official HD Video)",
    channel: "Chris Brown",
    meta: "807M views • 16 years ago",
  },
  {
    id: 3,
    thumbnail: "/pic3.png",
    title: "Chris Brown - No Guidance (Official Video) ft. Drake",
    channel: "Chris Brown",
    meta: "504M views • 6 years ago",
  },
  {
    id: 4,
    thumbnail: "/pic4.png",
    title: "Chris Brown - Under The Influence (Official Video)",
    channel: "Chris Brown",
    meta: "502M views • 3 years ago",
  },

    {
    id: 5,
    thumbnail: "/pic5.png",
    title: "Chris Brown - New Flame (Official Video) ft. Usher, Rick Ross",
    channel: "Chris Brown",
    meta: "536M views • 11 years ago",
  },

    {
    id: 6,
    thumbnail: "/pic6.png",
    title: "Chris Brown - Kiss Kiss (Feat. T-Pain) (Official HD Video) ft. T-Pain",
    channel: "Chris Brown",
    meta: "451M views • 16 years ago",
  },

    {
    id: 7,
    thumbnail: "/pic7.png",
    title: "Chris Brown - Next To You ft. Justin Bieber",
    channel: "Chris Brown",
    meta: "356M views • 14 years ago",
  },

];


export default function Sidebar() {
  return (
    <div className="w-[380px]">

    
<div className="flex items-center gap-[6px] mb-4 whitespace-nowrap">
  <button className="h-[28px] px-[10px] rounded-full bg-white text-black text-[13px] font-medium leading-none">
    All
  </button>

  <button className="h-[28px] px-[10px] rounded-full bg-ytGray text-white text-[13px] font-medium leading-none hover:bg-[#3a3a3a] transition">
    From your search
  </button>

<button className="h-[28px] px-[10px] rounded-full bg-ytGray hover:bg-[#3a3a3a] transition flex items-center">
  <span className="text-[13px] font-medium text-white whitespace-nowrap overflow-hidden block w-[137px]">
    From Chris Brown
  </span>
</button>

  <button className="w-[28px] h-[28px] flex items-center justify-center rounded-full hover:bg-[#3a3a3a] transition">
    <HiChevronRight className="text-[18px]" />
  </button>
</div>


      {/* VIDEOS */}
     {videos.map((video) => (
  <div key={video.id} className="flex gap-3 mb-4">
    <img
      src={video.thumbnail}
      alt={video.title}
      className="w-40 h-24 rounded-lg object-cover flex-shrink-0"
    />

    <div>
      <p className="text-sm font-semibold leading-tight line-clamp-2">
        {video.title}
      </p>

      <p className="text-xs text-ytLightGray mt-1">
        {video.channel}
      </p>

      <p className="text-xs text-ytLightGray">
        {video.meta}
      </p>
    </div>
  </div>
))}

    </div>
  );
}
