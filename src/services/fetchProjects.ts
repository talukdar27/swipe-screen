import { supabase } from "../services/supabaseClient";
import { transformWhyWorkForUs } from "../types/supabase.types";
import { Dispatch, SetStateAction } from "react";
import { ProjectCardSchema } from "../types/swipescreen.types";

const fetchProjects = async (
  setLoading: Dispatch<SetStateAction<boolean>>,
  setError: Dispatch<SetStateAction<string | null>>,
  setCards: Dispatch<SetStateAction<ProjectCardSchema[]>>
) => {
  try {
    console.log("🔄 Starting to fetch projects...");
    setLoading(true);
    setError(null);

    // Fetch projects with client data using a join
    // Fixed: Use correct column names matching the database schema
    const { data: projects, error: projectError } = await supabase
      .from("projects")
      .select(
        `
          *,
          clients!projects_clientid_fkey(
            name,
            industry,
            location,
            rating,
            whyworkforus,
            reviewscount
          )
        `
      )
      .eq("status", "open"); // Changed to match the default status in your schema

    console.log("📊 Supabase query result:", { projects, projectError });

    if (projectError) {
      console.error("❌ Supabase error:", projectError);
      throw projectError;
    }

    if (!projects || projects.length === 0) {
      console.log("⚠️ No projects found");
      setError("No projects found");
      setCards([]);
      return;
    }

    console.log("📋 Raw projects data:", projects);

    // Transform the data to match your ProjectCardSchema
    const transformedCards: ProjectCardSchema[] = projects.map(
      (project, index) => {
        console.log(`🔄 Transforming project ${index + 1}:`, project);

        const transformedCard = {
          id: project.id,
          applicants: project.applicants || 0,
          date_posted: new Date(project.date_posted),
          title: project.title,
          price: project.price,
          duration: project.duration,
          topics: project.topics || [],
          details: {
            description: project.description,
            perks: project.perks || [],
            deliverables: project.deliverables || [],
          },
          client: {
            name: project.clients?.name || "Unknown Client",
            category: project.clients?.industry || "Unknown Industry",
            reviewCount: project.clients?.reviewscount || 0,
            rating: project.clients?.rating || 0,
            location: project.clients?.location || "Unknown Location",
            whywork: transformWhyWorkForUs(project.clients?.whyworkforus || ""),
          },
        };

        console.log(`✅ Transformed card ${index + 1}:`, transformedCard);
        return transformedCard;
      }
    );

    console.log("🎯 Final transformed cards:", transformedCards);
    setCards(transformedCards);
  } catch (err) {
    console.error("❌ Error fetching projects:", err);
    setError(err instanceof Error ? err.message : "Failed to fetch projects");
  } finally {
    setLoading(false);
    console.log("🏁 Fetch projects completed");
  }
};

export default fetchProjects;
