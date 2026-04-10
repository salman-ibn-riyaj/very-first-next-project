'use client'
import React, { createContext, useState } from 'react';


export const InstalledAppContext = createContext();
const ContextApi = ({children}) => {

    const [installedApp, setInstalledApps] = useState([]);

    const value = {
        installedApp, setInstalledApps
    }

    return (
        <div>
            <InstalledAppContext.Provider value={value}>
                {children}
            </InstalledAppContext.Provider>
        </div>
    );
};

export default ContextApi;