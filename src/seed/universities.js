const mongoose= require("mongoose")
const dotenv=require("dotenv")
const University=require("../models/University");

dotenv.config();

const universities =[

  {
    name: "University of Toronto",
    country: "Canada",
    availableDegrees: ["Masters", "Bachelors"],
    fields: ["Computer Science", "Engineering", "Data Science"],
    costLevel: "HIGH",
    competitionLevel: "HIGH",
    avgGPARequirement: "3.5+",
    intake: ["Fall"]
  },
  {
    name: "University of British Columbia",
    country: "Canada",
    availableDegrees: ["Masters"],
    fields: ["Computer Science", "Data Science", "AI"],
    costLevel: "HIGH",
    competitionLevel: "HIGH",
    avgGPARequirement: "3.3+",
    intake: ["Fall"]
  },
  {
    name: "Arizona State University",
    country: "USA",
    availableDegrees: ["Masters", "Bachelors"],
    fields: ["Computer Science", "IT", "Business Analytics"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.0+",
    intake: ["Fall", "Spring"]
  },
  {
    name: "University of Waterloo",
    country: "Canada",
    availableDegrees: ["Masters", "PhD"],
    fields: ["Computer Science", "Mathematics", "Accounting"],
    costLevel: "HIGH",
    competitionLevel: "HIGH",
    avgGPARequirement: "3.7+",
    intake: ["Fall", "Winter"]
  },
  {
    name: "McGill University",
    country: "Canada",
    availableDegrees: ["Masters", "Bachelors"],
    fields: ["Biology", "Psychology", "Computer Science"],
    costLevel: "HIGH",
    competitionLevel: "HIGH",
    avgGPARequirement: "3.4+",
    intake: ["Fall", "Winter"]
  },
  {
    name: "University of Illinois Urbana-Champaign",
    country: "USA",
    availableDegrees: ["Masters", "PhD"],
    fields: ["Engineering", "Physics", "Computer Science"],
    costLevel: "HIGH",
    competitionLevel: "HIGH",
    avgGPARequirement: "3.6+",
    intake: ["Fall", "Spring"]
  },
  {
    name: "Northeastern University",
    country: "USA",
    availableDegrees: ["Masters"],
    fields: ["Cybersecurity", "Marketing", "Data Science"],
    costLevel: "HIGH",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.2+",
    intake: ["Fall", "Spring", "Summer"]
  },
  {
    name: "New Jersey Institute of Technology",
    country: "USA",
    availableDegrees: ["Masters"],
    fields: ["Architecture", "Computer Science", "Finance"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.0+",
    intake: ["Fall", "Spring"]
  },
  {
    name: "University of Manitoba",
    country: "Canada",
    availableDegrees: ["Masters"],
    fields: ["Nursing", "Engineering", "Environmental Science"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.0+",
    intake: ["Fall", "Winter"]
  },
  {
    name: "Rochester Institute of Technology",
    country: "USA",
    availableDegrees: ["Masters", "Bachelors"],
    fields: ["Game Development", "Photography", "Software Engineering"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.0+",
    intake: ["Fall", "Spring", "Summer"]
  },
  {
    name: "University of Saskatchewan",
    country: "Canada",
    availableDegrees: ["Masters"],
    fields: ["Agriculture", "Veterinary Medicine", "AI"],
    costLevel: "LOW",
    competitionLevel: "LOW",
    avgGPARequirement: "2.8+",
    intake: ["Fall", "Winter"]
  },
  {
    name: "California State University Long Beach",
    country: "USA",
    availableDegrees: ["Masters"],
    fields: ["Film Production", "Marine Biology", "Computer Science"],
    costLevel: "LOW",
    competitionLevel: "LOW",
    avgGPARequirement: "2.8+",
    intake: ["Fall", "Spring"]
  },
  {
    name: "Simon Fraser University",
    country: "Canada",
    availableDegrees: ["Masters"],
    fields: ["Criminology", "Big Data", "Kinesiology"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.1+",
    intake: ["Fall", "Spring"]
  },
  {
    name: "University of Cincinnati",
    country: "USA",
    availableDegrees: ["Masters"],
    fields: ["Design", "Criminal Justice", "Computer Science"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.0+",
    intake: ["Fall", "Spring"]
  },
  {
    name: "Dalhousie University",
    country: "Canada",
    availableDegrees: ["Masters"],
    fields: ["Oceanography", "Health Sciences", "Computer Science"],
    costLevel: "MEDIUM",
    competitionLevel: "MEDIUM",
    avgGPARequirement: "3.1+",
    intake: ["Fall", "Winter"]
  }
];

async function seed(){
  try{
    await mongoose.connect(process.env.MONGO_URI)

    await University.deleteMany();
    await University.insertMany(universities);

    console.log("Universities seeded");
    process.exit();
  }
  catch(error){
    console.log(error);
    process.exit(1);
  }
}

seed();
