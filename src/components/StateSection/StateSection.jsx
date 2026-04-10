

const StateSection = () => {
    return (
        <div className="bg-purple-500 py-12 text-center text-white">
            <h2 className="text-3xl font-bold text-center">Trusted by Millions, Built for You</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 my-4">
                <div>
                    <p className="">Total Downloads</p>
                    <h2 className="font-bold text-3xl">29.6M</h2>
                    <p>21% more than last month</p>
                </div>
                <div>
                    <p>Total Reviews</p>
                    <h2 className="font-bold text-3xl">906K</h2>
                    <p>46% more than last month</p>
                </div>
                <div>
                    <p>Active Apps</p>
                    <h2 className="font-bold text-3xl">132+</h2>
                    <p>31 more will Launch</p>
                </div>
            </div>
        </div>
    );
};

export default StateSection;