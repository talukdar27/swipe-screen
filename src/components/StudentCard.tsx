import { StudentCardSchema } from "../types/swipescreen.types";

import {
  View,
  Text,
  ScrollView,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Linking,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Animated, { Easing, LinearTransition } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Feather, Ionicons } from "@expo/vector-icons";

type IonIconNames = "logo-linkedin" | "logo-github" | "link";
const getIconNameFromBrand = (brandName: string): IonIconNames => {
  const brandLogoMap: Record<string, IonIconNames> = {
    LinkedIn: "logo-linkedin",
    Github: "logo-github",
  };

  return brandLogoMap[brandName] || "link";
};

const StudentCard = ({ card }: { card: StudentCardSchema }) => {
  const safeInsets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 rounded-2xl pb-5 bg-surface gap-2"
      style={{ paddingTop: safeInsets.top }}
    >
      {/* Personal Info */}
      <View className="mt-10 gap-6 px-10">
        {/* Title */}
        <View className="flex flex-row justify-between">
          {/* Left */}
          <View className="gap-2">
            {/* Name and Icons */}
            <View className="flex-row items-baseline gap-4">
              <Text className="font-cormorant-bold text-5xl">{card.name}</Text>
              {/* Icons */}
              <View className="flex-row gap-2">
                {card.socials.map((value, index) => (
                  <TouchableOpacity
                    key={index}
                    className="bg-elevated self-start p-1 rounded-lg"
                    onPress={() => Linking.openURL(value.link)}
                  >
                    <Ionicons
                      name={getIconNameFromBrand(value.brandName)}
                      size={22}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </View>
            <Text className="text-3xl font-cormorant-bold">
              {card.primarySkill}
            </Text>
            <View className="flex-row gap-2 ml-2">
              <Ionicons name="book-outline" size={24} />
              <Text className="align-middle font-cormorant text-xl">
                {card.qualification}
              </Text>
            </View>
          </View>
          {/* Right */}
          <View className="bg-primary rounded-full w-14 h-14 flex-row justify-evenly items-center m-5">
            <Ionicons name="star" color={"white"} size={16} />
            <Text className="text-surface -mt-2 text-xl font-cormorant-bold">
              {card.rating}
            </Text>
          </View>
        </View>
        {/* Skills */}
        <ScrollView
          horizontal={true}
          className="w-full"
          showsHorizontalScrollIndicator={false}
        >
          {/* Required for scrolling within the card!! */}
          <TouchableWithoutFeedback>
            <View className="flex flex-row gap-4 justify-center items-center">
              {card.skills.map((value, index) => {
                return (
                  <Text
                    key={index}
                    className="px-4 py-1.5 rounded-md bg-accent font-cormorant-bold text-md"
                  >
                    {value}
                  </Text>
                );
              })}
            </View>
          </TouchableWithoutFeedback>
        </ScrollView>
        {/* Description / Bio */}
        <View>
          <Text className="font-cormorant text-xl">{card.description}</Text>
        </View>
      </View>

      <ScrollView className="px-10">
        <TouchableWithoutFeedback>
          <View className="gap-5 pb-10">
            {/* Projects */}
            <View className="gap-5">
              <Text className="font-cormorant-bold text-3xl">Projects</Text>
              {card.projects.map((project, index) => (
                <View key={index} className="flex-1 bg-elevated rounded-xl p-5">
                  <Text className="font-bold text-xl">{project.title}</Text>
                  <ScrollView
                    horizontal={true}
                    className="w-full mt-2"
                    showsHorizontalScrollIndicator={false}
                  >
                    {/* Required for scrolling within the card!! */}
                    <TouchableWithoutFeedback>
                      <View className="flex flex-row gap-4 justify-center items-center">
                        {project.topics.map((value, index) => {
                          return (
                            <Text
                              key={index}
                              className="px-4 py-1 rounded-md bg-secondary-accent font-cormorant-bold text-sm"
                            >
                              {value}
                            </Text>
                          );
                        })}
                      </View>
                    </TouchableWithoutFeedback>
                  </ScrollView>
                  <Text className="text-sm mt-5 leading-6">{project.description}</Text>
                </View>
              ))}
            </View>
            {/* Experience  */}
             <View className="gap-5">
              <Text className="font-cormorant-bold text-3xl">Experience</Text>
              {card.experience.map((experience, index) => (
                <View key={index} className="flex-1 rounded-xl">
                  <Text className="font-bold text-xl">{experience.title}</Text>
                  <ScrollView
                    horizontal={true}
                    className="w-full mt-2"
                    showsHorizontalScrollIndicator={false}
                  >
                    {/* Required for scrolling within the card!! */}
                    <TouchableWithoutFeedback>
                      <View className="flex flex-row gap-4 justify-center items-center">
                        {experience.skills.map((value, index) => {
                          return (
                            <Text
                              key={index}
                              className="px-4 py-1 rounded-md bg-secondary-accent font-cormorant-bold text-sm"
                            >
                              {value}
                            </Text>
                          );
                        })}
                      </View>
                    </TouchableWithoutFeedback>
                  </ScrollView>
                  <Text className="text-sm mt-5 leading-6">{experience.description}</Text>
                </View>
              ))}
            </View>
             {/* Awards */}
             <View className="gap-5">
              <Text className="font-cormorant-bold text-3xl">Awards</Text>
              {
                card.awards.map((award, index) => (
                  <View key={index} className="flex-row gap-4">
                    <Ionicons name="trophy-sharp" size={24}/>
                    <Text className="font-bold text-sm">{award}</Text>
                  </View>
                ))
              }
              
            </View>
          </View>
        </TouchableWithoutFeedback>
      </ScrollView>
    </View>
  );
};

export default StudentCard;
