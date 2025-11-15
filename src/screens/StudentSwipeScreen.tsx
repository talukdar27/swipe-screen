// screens/SwipeScreen.tsx
import React, { useState, useEffect } from "react";
import { View, Alert, Button, ActivityIndicator, Text } from "react-native";
import Swiper from "react-native-deck-swiper";
import {
  ProjectCardSchema,
  StudentCardSchema,
  studentCardsExample,
} from "../types/swipescreen.types";
import ProjectCard from "../components/ProjectCard";
import fetchStudentCards from "../services/fetchStudentCards";
import StudentCard from "../components/StudentCard";
import { useRoute } from "@react-navigation/native";

const StudentSwipeScreen = () => {
  const route = useRoute();
  const [projectCards, setProjectCards] = useState<ProjectCardSchema[]>([]);
  const [studentCards, setStudentCards] = useState<StudentCardSchema[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchStudentCards(setLoading, setError, setStudentCards);
  }, []);

  const handleSwipeLeft = (cardIndex: number) => {
    console.log(`Swiped left on card ${cardIndex}`);
  };

  const handleSwipeRight = (cardIndex: number) => {
    console.log(`Swiped right on card ${cardIndex}`);
  };

  const handleSwipedAll = () => {};

  if (loading) {
    return (
      <View className="flex-1 bg-gray-100 justify-center items-center">
        <ActivityIndicator size="large" color="#0000ff" />
        <Text className="mt-4 text-lg">Loading students...</Text>
      </View>
    );
  }

  if (error) {
    console.error("Error fetching student cards:", error);
    return (
      <View className="flex-1 bg-gray-100 justify-center items-center px-4">
        <Text className="text-red-500 text-lg text-center mb-4">{error}</Text>
        <Button
          title="Retry"
          onPress={() => fetchStudentCards(setLoading, setError, setStudentCards)}
        />
      </View>
    );
  }

  if (studentCards.length === 0) {
    return (
      <View className="flex-1 bg-gray-100 justify-center items-center px-4">
        <Text className="text-lg text-center mb-4">No students available</Text>
        <Button
          title="Refresh"
          onPress={() => fetchStudentCards(setLoading, setError, setStudentCards)}
        />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100 mb-0">
      <Swiper
        cards={studentCards}
        renderCard={(card: StudentCardSchema) => <StudentCard card={card} />}
        onSwipedLeft={handleSwipeLeft}
        onSwipedRight={handleSwipeRight}
        onSwipedAll={handleSwipedAll}
        cardIndex={0}
        backgroundColor="transparent"
        stackSize={3}
        stackSeparation={15}
        disableTopSwipe
        disableBottomSwipe
        childrenOnTop={true}
        cardVerticalMargin={0}
        cardHorizontalMargin={0}
        verticalSwipe={false}
      />
    </View>
  );
};

export default StudentSwipeScreen;
