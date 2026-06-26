import { useEffect, useState } from "react";
import { ArrowUp  } from "lucide-react";

function ScrollBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };


  return (
    <>
      {visible && (
        <button
          onClick={scrollTop}
          className="
          fixed
          bottom-6
          right-6
          z-50
          w-14
          h-14
          rounded-full
          bg-blue-600
          text-white
          flex
          items-center
          justify-center
          shadow-lg
          hover:bg-blue-700
          transition
          duration-300
          hover:-translate-y-1
          "
        >
          <ArrowUp  className="w-6 h-6 " />
        </button>
      )}
    </>
  );
}

export default ScrollBar;