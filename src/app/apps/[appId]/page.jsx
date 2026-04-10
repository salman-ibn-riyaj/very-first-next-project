"use client";

import ContextApi, { InstalledAppContext } from "@/components/ContextApi/ContextApi";
import useData from "@/hooks/useData";
import Image from "next/image";
import { useRouter } from "next/navigation";

import React, { use, useContext } from "react";
import toast from "react-hot-toast";
import { PropagateLoader } from "react-spinners";

const AppDetails = ({ params }) => {
    const  {installedApp, setInstalledApps} = useContext(InstalledAppContext);

    const handleInstalledApps = () => {
        const isExist = installedApp.find(it => it.id ===expectedData.id);

        if(isExist){
            toast.error(`${expectedData.title} is already installed`);
            return;
        }
        
        const udpdatedInstalledApps = [...installedApp, expectedData];
        setInstalledApps(udpdatedInstalledApps);
        toast.success(`${expectedData.title} successfully Installed`)
    }

    console.log(installedApp);
  const router = useRouter();
  const { appId } = use(params);
  console.log(appId);

  const { apps } = useData();
  console.log(apps);

  if (apps.length === 0)
    return (
      <div>
        <PropagateLoader />
      </div>
    );

  const expectedData = apps.find((item) => item.id === parseInt(appId));
  console.log(expectedData);

  // const res = await fetch('http://localhost:3000/appsData.json');
  // const apps = await res.json();
  // console.log(appId,'from dynamic');
  // const detailDataApp = apps.find(app => app.id === parseInt(appId));
  // console.log(detailDataApp);

  // console.log(apps);

  return (
    <div className="my-4 bg-blue-300 rounded-xl p-5">
      <div className="flex gap-4">
        <Image
          className="mb-4"
          src={expectedData.image}
          width="200"
          height="200"
          alt="apps"
        ></Image>

        <div>
          <h2 className="text-3xl">{expectedData.title}</h2>

          <h2 className="font-bold">{expectedData.downloads}</h2>

          <div className="flex items-center">
            <button onClick={handleInstalledApps} className="btn btn-warning mr-4">Install Now</button>

            <button onClick={() => router.back()} className="btn btn-error">
              Go to apps page
            </button>
          </div>
        </div>
      </div>
      <hr />
      <h2 className="text-3xl">Description:</h2>
      <p>{expectedData.description}</p>
    </div>
  );
};

export default AppDetails;
