"use client";
import { InstalledAppContext } from "@/components/ContextApi/ContextApi";
import Image from "next/image";
import { useContext } from "react";
import toast from "react-hot-toast";

const InstallationPage = () => {
  const { installedApp, setInstalledApps } = useContext(InstalledAppContext);

  const handleDelete = (item) => {
    const filteredApps = installedApp.filter((itm) => itm.id !== item.id);

    setInstalledApps(filteredApps);
    toast.error(`${item.title} deleted`);
  };
  console.log(installedApp);
  return (
    <>
      {installedApp.length === 0 ? (
        <div className="flex justify-center items-center h-screen font-bold text-6xl text-red-500 bg-purple-200">No installations yet</div>
      ) : (
        <div>
          {installedApp.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-5 bg-green-300 rounded-md mb-3 max-w-6xl mx-auto mt-4"
            >
              <Image
                src={item.image}
                alt="image"
                width={150}
                height={150}
              ></Image>

              <button
                onClick={() => handleDelete(item)}
                className="btn btn-warning"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default InstallationPage;
