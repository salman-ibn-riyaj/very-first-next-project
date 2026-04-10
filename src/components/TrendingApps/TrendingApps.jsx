"use client";
import useData from "@/hooks/useData";
import AppCard from "../AppCard/AppCard";
import Link from "next/link";

const TrendingApps = () => {
  const { apps, setApps } = useData();
  console.log(apps);
  return (
    <div className="my-12">
      <div className="text-center mt-4">
        <h2 className="text-3xl font-bold">Trending Apps</h2>
        <p className="text-gray-500">
          Explore All Trending Apps on the Market developed by us
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 my-12 container mx-auto">
        {apps.slice(0, 8).map((app) => (
          <AppCard key={app.id} app={app}></AppCard>
        ))}
      </div>

      <Link href={'/apps'}>
        <div className="flex justify-center mt-4">
          <button className="btn bg-purple-600 text-white">Show All</button>
        </div>
      </Link>
    </div>
  );
};

export default TrendingApps;
