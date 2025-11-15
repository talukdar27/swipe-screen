import { ProjectCardSchema } from "../types/swipescreen.types";

import {
  View,
  Text,
  ScrollView,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Animated, { Easing, LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { timeAgo } from "../services/timeago";
import { Feather, Ionicons } from "@expo/vector-icons";

const ProjectCard = ({ card }: { card: ProjectCardSchema }) => {
  const [activeTab, setActiveTab] = useState("details");
  const safeInsets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 rounded-2xl px-8 pb-5 bg-surface"
      style={{ paddingTop: safeInsets.top }}
    >
      <View className="flex flex-row justify-between items-center w-full mt-10 px-4 mb-2">
        <Text className="font-cormorant text-xl">
          {card.applicants} Applicants
        </Text>
        <Text className="font-cormorant text-xl">
          Posted {timeAgo(card.date_posted)}
        </Text>
      </View>

      {/* card */}
      <View className="flex flex-col items-center justify-center bg-elevated rounded-xl py-10 px-5 mt-2 gap-8">
        {/* Heading */}
        <Text className="text-3xl font-cormorant-bold text-center px-10">
          {card.title}
        </Text>
        {/* Pricing */}
        <View className="flex flex-row items-center justify-center gap-10">
          <View className="flex flex-col items-center justify-center p-2">
            <Text className="font-cormorant-bold text-4xl">₹{card.price}</Text>
            <Text className="font-cormorant text-lg">fixed price</Text>
          </View>
          <View className="flex flex-col items-center justify-center p-2">
            <Text className="font-cormorant-bold text-4xl">
              {card.duration}
            </Text>
            <Text className="font-cormorant text-lg">duration</Text>
          </View>
        </View>
        {/* chips */}
        <ScrollView
          horizontal={true}
          className="w-full"
          showsHorizontalScrollIndicator={false}
        >
          {/* Required for scrolling within the card!! */}
          <TouchableWithoutFeedback>
            <View className="flex flex-row gap-6 p-2 justify-center items-center">
              {card.topics.map((value, index) => {
                return (
                  <Text
                    key={index}
                    className="px-4 py-1 rounded-md bg-accent font-cormorant-bold"
                  >
                    {value}
                  </Text>
                );
              })}
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
      </View>

      <View className="flex-1">
        {/* Tab switcher */}
        <View className="relative flex-row bg-elevated my-8 mx-4 rounded-full">
          <Animated.View
            layout={LinearTransition.easing(Easing.cubic).duration(250)}
            className={`absolute h-full bg-active rounded-full ${activeTab === "details" ? "left-0" : "left-1/2"} w-1/2`}
          />
          <TouchableOpacity
            onPress={() => setActiveTab("details")}
            className={`w-1/2 py-2 rounded-full`}
          >
            <Text className="text-center font-cormorant text-xl">Details</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab("client")}
            className={`w-1/2 py-2 rounded-full`}
          >
            <Text className="text-center font-cormorant text-xl">Client</Text>
          </TouchableOpacity>
        </View>
        {/* Details */}
        {activeTab == "details" && (
          <ScrollView className="h-full px-4" showsVerticalScrollIndicator={true}>
            <TouchableWithoutFeedback>
              <View className="flex gap-4">
                <View className="flex gap-2">
                  <Text className="font-cormorant-bold text-3xl">
                    description
                  </Text>
                  <Text className="font-cormorant-bold text-lg">
                    {card.details.description}
                  </Text>
                </View>
                <View className="flex gap-2">
                  <Text className="font-cormorant-bold text-3xl">perks</Text>
                  {card.details.perks.map((value, index) => (
                    <View key={index} className="ml-2">
                      <Text className="font-cormorant-bold text-lg">
                        <Feather name="check-circle" /> {value}
                      </Text>
                    </View>
                  ))}
                </View>
                <View className="flex gap-2">
                  <Text className="font-cormorant-bold text-3xl">
                    deliverables
                  </Text>
                  {card.details.deliverables.map((value, index) => (
                    <View key={index} className="ml-2">
                      <Text className="font-cormorant-bold text-lg">
                        <Feather name="check-circle" /> {value}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </ScrollView>
        )}
        {/* Client */}
        {activeTab == "client" && (
          <ScrollView className="h-full px-4" showsVerticalScrollIndicator={true}>
            <TouchableWithoutFeedback>
              <View className="flex gap-10" style={{}}>
                <View className="flex gap-4">
                  <View className="flex flex-row justify-between items-center">
                    <View className="flex flex-col gap-4">
                      <Text className="font-cormorant-bold text-3xl">
                        {card.client.name}
                      </Text>
                      <Text className="font-cormorant-bold bg-elevated self-start py-2 px-4 rounded-md">
                        {card.client.category}
                      </Text>
                      <View className="flex-row">
                        <Ionicons name="location-sharp" size={24} />
                        <Text className="font-cormorant text-xl">
                          {card.client.location}
                        </Text>
                      </View>
                    </View>
                    <View className="flex justify-center items-center gap-2">
                      <View className="bg-primary rounded-full w-14 h-14 flex justify-evenly items-center">
                        <Text className="text-surface font-cormorant text-xl">
                          {card.client.rating}
                        </Text>
                        <Ionicons name="star" color={"white"} size={16} />
                      </View>
                      <View className="self-start">
                        <Text className="font-cormorant text-2xl">
                          {card.client.reviewCount} reviews
                        </Text>
                      </View>
                    </View>
                  </View>
                </View>
                <View className="flex gap-2">
                  <Text className="font-cormorant-bold text-3xl">
                    why work with us?
                  </Text>
                  {card.client.whywork.map((value, index) => (
                    <View key={index} className="ml-2">
                      <Text className="font-cormorant-bold text-lg">
                        <Feather name="check-circle" /> {value}
                      </Text>
                    </View>
                  ))}
                </View>
              </View>
            </TouchableWithoutFeedback>
          </ScrollView>
        )}
      </View>
    </View>
  );
};

export default ProjectCard;
