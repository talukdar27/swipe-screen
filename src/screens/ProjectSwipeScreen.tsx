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
import fetchProjects from "../services/fetchProjects";
import StudentCard from "../components/StudentCard";
import { useRoute } from "@react-navigation/native";

const ProjectSwipeScreen = () => {
  const route = useRoute();
  const [projectCards, setProjectCards] = useState<ProjectCardSchema[]>([]);
  const [studentCards, setStudentCards] = useState<StudentCardSchema[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchProjects(setLoading, setError, setProjectCards);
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
        <Text className="mt-4 text-lg">Loading projects...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-gray-100 justify-center items-center px-4">
        <Text className="text-red-500 text-lg text-center mb-4">{error}</Text>
        <Button
          title="Retry"
          onPress={() => fetchProjects(setLoading, setError, setProjectCards)}
        />
      </View>
    );
  }

  if (projectCards.length === 0) {
    return (
      <View className="flex-1 bg-gray-100 justify-center items-center px-4">
        <Text className="text-lg text-center mb-4">No projects available</Text>
        <Button
          title="Refresh"
          onPress={() => fetchProjects(setLoading, setError, setProjectCards)}
        />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-gray-100 mb-0">
      <Swiper
        cards={projectCards}
        renderCard={(card: ProjectCardSchema) => <ProjectCard card={card} />}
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

export default ProjectSwipeScreen;
