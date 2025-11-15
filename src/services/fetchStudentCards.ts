import { supabase } from "../services/supabaseClient";
import { Dispatch, SetStateAction } from "react";
import { StudentCardSchema, SocialLink } from '../types/swipescreen.types';

const fetchStudentCards = async (
  setLoading: Dispatch<SetStateAction<boolean>>,
  setError: Dispatch<SetStateAction<string | null>>,
  setCards: Dispatch<SetStateAction<StudentCardSchema[]>>
) => {
  try {
    console.log("🔄 Starting to fetch student cards...");
    setLoading(true);
    setError(null);

    // Fetch students with related data using joins
    const { data: students, error: studentError } = await supabase
      .from("student_profiles")
      .select(
        `
          *
        `
      )

    console.log("📊 Supabase query result:", { students, studentError });

    if (studentError) {
      console.error("❌ Supabase error:", studentError);
      throw studentError;
    }

    if (!students || students.length === 0) {
      console.log("⚠️ No students found");
      setError("No students found");
      setCards([]);
      return;
    }

    console.log("📋 Raw students data:", students);

    // Transform the data to match StudentCardSchema
    const transformedCards: StudentCardSchema[] = students.map(
      (student, index) => {
        console.log(`🔄 Transforming student ${index + 1}:`, student);

        const transformedCard: StudentCardSchema = {
          id: student.id,
          name: student.name,
          primarySkill: student.primary_skill || "Developer",
          rating: student.rating || 0,
          socials: student.SocialLink?.map((social: SocialLink) => ({
            brandName: social.brandName,
            link: social.link,
          })) || [],
          qualification: student.qualification || "",
          skills: student.skills || [],
          description: student.description || "",
          projects: student.projects?.map((project: any) => ({
            title: project.title,
            topics: project.topics || [],
            description: project.description,
          })) || [],
          experience: student.experience?.map((exp: any) => ({
            title: exp.title,
            skills: exp.skills || [],
            description: exp.description,
          })) || [],
          awards: student.awards?.map((award: any) => award.award_name) || [],
        };

        console.log(`✅ Transformed student card ${index + 1}:`, transformedCard);
        return transformedCard;
      }
    );

    console.log("🎯 Final transformed student cards:", transformedCards);
    setCards(transformedCards);
  } catch (err) {
    console.error("❌ Error fetching student cards:", err);
    setError(err instanceof Error ? err.message : "Failed to fetch student cards");
  } finally {
    setLoading(false);
    console.log("🏁 Fetch student cards completed");
  }
};

export default fetchStudentCards;
