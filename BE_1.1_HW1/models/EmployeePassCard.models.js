import mongoose from "mongoose";

const employeePassCardSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  designation: {
    type: String,
    required: true,
    trim: true
  },
  employeeId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  dob: {
    type: Date,
    required: true
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    match: /.+\@.+\..+/   // basic email validation
  },
  phone: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  profileImage: {
    type: String   // URL or file path
  }
}, {
  timestamps: true
});

const EmployeePassCard = mongoose.model("EmployeePassCard", employeePassCardSchema);

export default EmployeePassCard;