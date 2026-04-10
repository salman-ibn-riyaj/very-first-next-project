import React, { useEffect, useState } from 'react';

const useData = () => {

    const [apps, setApps] = useState([]);


    useEffect(()=> {
        fetch('/appsData.json').then(res =>res.json()).then(data => setApps(data));
    },[])
    return {apps, setApps};
};

export default useData;