import React, { useEffect, useRef, useState } from "react";
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Animated, 
  Dimensions 
} from "react-native";

const { width, height } = Dimensions.get("window");

const UseRefExample: React.FC = () => {
  const animatedValue = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;
  const colorAnimation = useRef(new Animated.Value(0)).current;
  const [color, setColor] = useState("red");
  const counter = useRef({ number: 0 });

  console.log("render", counter);

  useEffect(() => {
    // Start animation when component mounts
    startAnimation();
  }, []);

  const startAnimation = () => {
    // Animate position (move down 300px and right 300px)
    Animated.parallel([
      Animated.timing(animatedValue, {
        toValue: { x: 300, y: 300 },
        duration: 2000,
        useNativeDriver: false,
      }),
      Animated.timing(colorAnimation, {
        toValue: 1,
        duration: 2000,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const resetAnimation = () => {
    Animated.parallel([
      Animated.timing(animatedValue, {
        toValue: { x: 0, y: 0 },
        duration: 1000,
        useNativeDriver: false,
      }),
      Animated.timing(colorAnimation, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleClick = () => {
    setColor(prev => prev === "blue" ? "red" : "blue");
  };

  const handleCounterClick = () => {
    counter.current.number++;
    console.log("render inside event", counter);
  };

  // Interpolate color animation
  const interpolatedColor = colorAnimation.interpolate({
    inputRange: [0, 1],
    outputRange: ["#FF0000", "#0000FF"], // red to blue
  });

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.animatedBox,
          {
            transform: animatedValue.getTranslateTransform(),
            backgroundColor: interpolatedColor,
          },
        ]}
      >
        <TouchableOpacity onPress={handleClick} style={styles.clickArea}>
          <Text style={styles.boxText}>Click me!</Text>
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={handleCounterClick}>
          <Text style={styles.buttonText}>Counter Click</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={() => setColor(prev => prev === "blue" ? "red" : "blue")}>
          <Text style={styles.buttonText}>Change Color</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={resetAnimation}>
          <Text style={styles.buttonText}>Reset Animation</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.button} onPress={startAnimation}>
          <Text style={styles.buttonText}>Start Animation</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
    position: "relative",
  },
  animatedBox: {
    width: 100,
    height: 100,
    position: "absolute",
    top: 50,
    left: 50,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 10,
  },
  clickArea: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  boxText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  controls: {
    position: "absolute",
    bottom: 100,
    left: 20,
    right: 20,
    gap: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});

export default UseRefExample;
