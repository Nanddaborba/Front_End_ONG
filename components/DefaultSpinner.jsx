import { useEffect, useState } from "react";
import { Fold } from "react-native-animated-spinkit";

const DefaultSpinner = () => {
  const colorsArray = [            
    "#FF007A",
    "#FD0101",
    "#f4d003",
    "#09BAE1",
  ];

  const getRandomColor = (currentColor) => {
    let newColor;
    do {
      newColor = colorsArray[Math.floor(Math.random() * colorsArray.length)];
    } while (newColor === currentColor);
    return newColor;
  };

  const [currentColor, setCurrentColor] = useState(getRandomColor(null));

  useEffect(() => {
    const colorInterval = setInterval(() => {
      setCurrentColor((prevColor) => getRandomColor(prevColor));
    }, 2000);

    return () => clearInterval(colorInterval);
  }, []);
  return <Fold size={80} color={currentColor} />;
};

export default DefaultSpinner;
