'use client'
import AppCard from '@/components/AppCard/AppCard';
import useData from '@/hooks/useData';
import React from 'react';

const AppsPage = () => {
    const {apps} = useData();
    console.log(apps);
    return (
        <div className='grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 container mx-auto gap-4 my-12'>
            {
                apps.map(app => <AppCard key={app.id} app={app}></AppCard>)
            }
        </div>
    );
};

export default AppsPage;