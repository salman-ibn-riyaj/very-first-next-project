import Image from "next/image";
import { FaAppStore, FaGooglePlay } from "react-icons/fa";
import bannerImg from "../../assets/images/hero.png";

const Banner = () => {
  return (
    <div>
      <div className="text-center space-y-2 my-4">
        <h2 className="text-5xl font-bold">We Build <br /> <span className="text-purple-500">Productive</span> Apps</h2>
        <p className="text-gray-500">
          At HERO.IO, we craft innovative apps designed to make everyday life
          simpler, smarter, and more exciting. <br />Our goal is to turn your ideas
          into digital experiences that truly make an impact.
        </p>

        <div className="flex items-center gap-2 justify-center text-gray-700">
          <button className="flex items-center gap-1 btn">
            <FaGooglePlay color="green"/>
            Google Play
          </button>
          <button className="btn flex items-center gap-1">
            {" "}
            <FaAppStore color="salmon"/>
            Apps Store
          </button>
        </div>
      </div>

      <div className="">
        <Image className="mx-auto" src={bannerImg} alt="banner image"></Image>
      </div>
    </div>
  );
};

export default Banner;
