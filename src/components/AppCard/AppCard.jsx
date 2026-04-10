import Image from "next/image";
import Link from "next/link";
import React from "react";
import { MdFileDownload, MdOutlineStarBorder } from "react-icons/md";

const AppCard = ({ app }) => {
  console.log(app);
  return (
    <Link href={`/apps/${app.id}`} className="bg-slate-300 rounded-md p-3">
      <Image
        src={app.image}
        width={200}
        height={200}
        alt="apps images"
        className="mx-auto rounded-md"
      ></Image>

      <h2>{app.title}</h2>
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 bg-green-200 text-green-700 p-1 rounded-md">
          <MdFileDownload />
          {app.downloads}
        </span>
        <span className="flex items-center gap-1 bg-amber-100 text-amber-600 p-1 rounded-md">
          <MdOutlineStarBorder />
          {app.ratingAvg}
        </span>
      </div>
    </Link>
  );
};

export default AppCard;
