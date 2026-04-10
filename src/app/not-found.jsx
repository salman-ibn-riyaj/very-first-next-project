// app/not-found.jsx

import Link from 'next/link';

const NotFound = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
            <h1 className="text-9xl font-bold text-purple-500">404</h1>
            <h2 className="text-3xl font-semibold mt-4">Page Not Found</h2>
            <p className="text-gray-500 mt-2">Oops! The page you are looking for does not exist.</p>
            <Link href="/" className="mt-6 btn bg-purple-500 text-white px-6 py-2 rounded-lg">
                Go Back Home
            </Link>
        </div>
    );
};

export default NotFound;