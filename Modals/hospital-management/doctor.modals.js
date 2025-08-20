import mongoose from "mongoose";

const doctorInDifferentHospital = new mongoose.Schema(
  {
    hospitalId: {
      types: mongoose.Schema.Types.ObjectId,
      ref: "Hospital",
    },
  },
  { timestamps: true }
);

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    qualification: {
      type: String,
      required: true,
    },
    experienceInYears: {
      type: Number,
      default: 0,
    },
    worksInHospitals: [doctorInDifferentHospital],
  },
  { timestamps: true }
);

export const Doctor = mongoose.model("Doctor", doctorSchema);
