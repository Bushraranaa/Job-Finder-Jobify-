import express from "express";
import bodyParser from "body-parser";
import pkg from "pg";
import bcrypt from "bcrypt"; //remember to apply toast for popup
import jwt from "jsonwebtoken";
import cors from "cors";
import multer from "multer";
import path from "path";
import fs from "fs";

const { Pool } = pkg;
const port = 3000;
const app = express();

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());



const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "job",
  password: "web!@#",
  port: 5432,
});

const JWT_SECRET = "yourSecretKey";

//--------------------------multer middleware for resume------------------------//

// create uploads folder if not exists
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/"); // absolute path
  },
  filename: function (req, file, cb) {
    const uniqueName = Date.now() + path.extname(file.originalname);
    cb(null, uniqueName);
  },
});

const upload = multer({ storage: storage });

//----------------------------signup-----------------------//

app.post("/signup", async (req, res) => {
  try {
    let { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
      return res
        .status(400)
        .json({ message: "All fields are required!", type: "error" });
    }

    role = role.toLowerCase().trim();

    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );
    if (existingUser.rows.length > 0) {
      return res.status(400).json({ message: "user already exists." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await pool.query(
      "INSERT INTO users (name, email, password, role) VALUES ($1, $2, $3, $4)",
      [name, email, hashedPassword, role]
    );

    res.status(200).json({ message: "User Registered successfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error!" });
  }
});

//----------------------------------login----------------------------//

app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body; //use email and passowrd to login

    const userResult = await pool.query(
      //seeing if the user exist with the email that is entered.
      " SELECT * FROM users WHERE email = $1",
      [email]
    );

    const user = userResult.rows[0];
    if (!user) {
      return res.status(400).json({ message: "user did not exist" });
    }

    const validPassword = await bcrypt.compare(password, user.password); //matching the password
    if (!validPassword) {
      return res.status(400).json({ message: "password is incorrect" });
    }

    const token = jwt.sign(
      //jwt token to show them the dashboard according to their role.
      {
        user_id: user.user_id,
        email: user.email,
        role: user.role,
      },
      JWT_SECRET,
      {
        expiresIn: "1h",
      }
    );
    res.json({
      message: "Login successful",
      token,
      user: {
        user_id: user.user_id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error!" });
  }
});

//-------------------------middleware function to check valid jwt key---------------------------//

function authenticateToken(req, res, next) {
  // request, response, and next
  const authHeader = req.headers["authorization"];
  console.log("Auth Header:", req.headers["authorization"]); // i add that myself (remember)

  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ error: "No token provided" }); // if no token

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ error: "Invalid token" });
    console.log("Decoded token:", user); // if invalid token
    req.user = user; // attact user info to req.user and continue
    next();
  });
}

//---------------------------------------------------Recruiter APIs to manage jobs----------------------------------------------------//

//----------------API for post or create job for Recruiter-----------------//

app.post("/post_job", authenticateToken, async (req, res) => {
  try {
    const { title, description, location, contract_question } = req.body;
    const recruiter_id = req.user.user_id; // taken from JWT token:  save the user_id which is stored in req.user and save it in a variable called recruiter_id.

    // no empty fields will be excepted
    if (!title || !description || !location || !contract_question ) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const existingJob = await pool.query(
      "SELECT * FROM jobs WHERE title = $1 AND description = $2 AND recruiter_id = $3",
      [title, description, recruiter_id]
    );

    if (existingJob.rows.length > 0) {
      return res
        .status(400)
        .json({ message: "can not post the same job again" });
    }

    if (!title || !location || !contract_question) {
    return res.status(400).json({ message: "All fields are required" });
  }

  //  Check word limits
  const titleWords = title.trim().split(/\s+/).length;
  const locationWords = location.trim().split(/\s+/).length;
  const questionWords = contract_question.trim().split(/\s+/).length;

  if (titleWords > 30) {
    return res.status(400).json({ message: "Title cannot be more than 30 words" });
  }

  if (locationWords > 10) {
    return res.status(400).json({ message: "Location cannot be more than 10 words" });
  }

  if (questionWords > 50) {
    return res.status(400).json({ message: "Contract question cannot be more than 50 words" });
  }


    // insert into database
    await pool.query(
      "INSERT INTO jobs (recruiter_id, title, description, location, contract_question) VALUES ($1, $2, $3, $4, $5)",
      [recruiter_id, title, description, location, contract_question]
    );
    // recruiter_id = req.user.user_id;

    res.status(201).json({ message: "Job created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

//----------------API for seeing the jobs created by Recruiter----------------//

app.get("/my_jobs", authenticateToken, async (req, res) => {
  try {
    const recruiter_id = req.user.user_id;
    const result = await pool.query(
      // "SELECT * FROM jobs" // get all the job, test this api at the end, i have confusion with this!!!!!!
      "SELECT * FROM jobs WHERE recruiter_id = $1",[recruiter_id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error" });
  }
});

//--------------API for editing the jobs created by Recruiter------------------//

app.put("/edit_job/:job_id", authenticateToken, async (req, res) => {
  try {
    const { job_id } = req.params; // gets the job id from the url, like:  req.params = {id: "15"}
    const { title, description, location, contract_question } = req.body;
    const recruiter_id = req.user.user_id;

    // first of all check the authentication
    const job = await pool.query(
      "SELECT * FROM jobs WHERE job_id = $1 AND recruiter_id = $2",
      [job_id, recruiter_id]
    );

    if (job.rows.length === 0) {
      return res
        .status(404)
        .json({ message: "no job_id or recruiter_id found!" });
    }

    if (!title || !location || !contract_question) {
    return res.status(400).json({ message: "All fields are required" });
  }

  // Check word limits
  const titleWords = title.trim().split(/\s+/).length;
  const locationWords = location.trim().split(/\s+/).length;
  const questionWords = contract_question.trim().split(/\s+/).length;

  if (titleWords > 30) {
    return res.status(400).json({ message: "Title cannot be more than 30 words" });
  }

  if (locationWords > 10) {
    return res.status(400).json({ message: "Location cannot be more than 10 words" });
  }

  if (questionWords > 50) {
    return res.status(400).json({ message: "Contract question cannot be more than 50 words" });
  }


    //updating the job
    const result = await pool.query(
      "UPDATE jobs SET title = $1, description = $2, location = $3, contract_question = $4 WHERE job_id =$5",
      [title, description, location, contract_question, job_id]
    );

    res.status(200).json({ message: "job updated sucessfully!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error!" });
  }
});

//---------------API for deleting the jobs created by Recruiter-----------------//

app.delete("/delete_job/:job_id", authenticateToken, async (req, res) => {
// "delete_job/&{job_id}" try this again.
  try {
    const { job_id } = req.params;
    const recruiter_id = req.user.user_id;

    // checking authentication
    const job = await pool.query(
      "SELECT * FROM jobs WHERE job_id = $1 AND recruiter_id = $2",
      [job_id, recruiter_id]
    );

    if (job.rows.length === 0) {
      return res
        .status(404)
        .json({ message: "No job found for this recruiter" });
    }

    // delete job
    await pool.query(
      "DELETE FROM jobs WHERE job_id = $1 AND recruiter_id = $2",
      [job_id, recruiter_id]
    );

    res.status(200).json({ message: "Job deleted successfully!" });
  } catch (err) {
    // Handle foreign key constraint error
    if (err.code === "23503") {
      return res.status(400).json({
        message:
          "You can’t delete this job because people have already applied.",
      });
    }

    console.error(err);
    res.status(500).json({ message: "Server error!" });
  }
});

//------------------API for seeing who appled for the job created by Recruiter----------------//

app.get("/applications/:job_id", authenticateToken, async (req, res) => {
  try {
    const { job_id } = req.params;
    const recruiter_id = req.user.user_id;

    // checking authentication
    const job = await pool.query(
      "SELECT * FROM jobs WHERE job_id = $1 AND recruiter_id = $2",
      [job_id, recruiter_id]
    );
    if (job.rows.length === 0) {
      return res
        .status(404)
        .json({ message: "no job_id and recruiter_id found" });
    }

    // seeing who applied for a job

    const result = await pool.query(
      `SELECT a.app_id, a.full_name, a.email, a.phone, a.gender, 
              a.resume, a.contract_answer, u.name AS seeker_name
       FROM applications a
       JOIN users u ON a.seeker_id = u.user_id
       WHERE a.job_id = $1`,
      [job_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "server error!" });
  }
});

//-----------------------------------------------------Recruiter APIs END------------------------------------------------------------//

//------------------------------------------------------Job Seeker APIs-----------------------------------------------------------//

//------------------API for seeing all the jobs-----------------//

app.get("/all_jobs", authenticateToken, async (req, res) => {
  try {
    const { location } = req.query;
    
    let result;
    if (location) {
      result = await pool.query("SELECT * FROM jobs WHERE location ILIKE $1", [
        `%${location}%`,
      ]);
    } else {
      result = await pool.query("SELECT * FROM jobs");
    }

  
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// Get jobs by created date
app.get("/created_at", authenticateToken, async (req, res) => {
  try {
    const { created_at } = req.query;
    let result;

    if (created_at) {
      // Compare only the DATE part (ignore time)
      result = await pool.query(
        "SELECT * FROM jobs WHERE DATE(created_at) = $1",
        [created_at]
      );
    } else {
      result = await pool.query("SELECT * FROM jobs");
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// date range 
app.get("/jobs/date-range", authenticateToken, async (req, res) => {
  try {
    const { startDate } = req.query;
    const { endDate } = req.query;

    let result;

    if (startDate && endDate) {
      
      result = await pool.query(
        "SELECT * FROM jobs WHERE created_at BETWEEN $1 and $2",
        [startDate, endDate]
      );
    } else {
      result = await pool.query("SELECT * FROM jobs");
    }

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// cities for selected jobs

app.get("/cities", async (req, res) => {
  try {
    const result = await pool.query("SELECT DISTINCT location FROM jobs");
    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// to get all the jobs for selected location
app.get("/location", async (req, res) => {
  try {
    const { location } = req.query;
    let result;

    if (location) {
      result = await pool.query("SELECT * FROM jobs WHERE location ILIKE $1", [`%${location}%`]);
    } else {
      result = await pool.query("SELECT * FROM jobs");
    }

    res.status(200).json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


//------------------API for APPLYING FOR the jobs------------------//

app.post(
  "/apply_job/:job_id",
  authenticateToken,
  upload.single("resume"), // Multer middleware handles the file
  async (req, res) => {
    try {
      const { role, user_id } = req.user;
      if (role !== "job seeker") {
        return res.status(403).json({ message: "Access denied" });
      }

      const { job_id } = req.params;
      const { full_name, email, phone, gender, contract_answer } = req.body;

      if (!full_name || !email || !phone || !gender || !contract_answer) {
        return res.status(400).json({ message: "All fields are required" });
      }

      // Check if a file was uploaded
      if (!req.file) {
        return res.status(400).json({ message: "Please upload the resume" });
      }

      const resumePath = req.file ? req.file.path : null; // path to the saved file

      // Check if job seeker already applied to this job
      const existingApplication = await pool.query(
        "SELECT * FROM applications WHERE job_id = $1 AND seeker_id = $2",
        [job_id, user_id]
      );

      if (existingApplication.rows.length > 0) {
        return res
          .status(400)
          .json({ message: "You have already applied for this job" });
      }

      // Insert application
      await pool.query(
        `INSERT INTO applications 
          (job_id, seeker_id, full_name, email, phone, gender, resume, contract_answer)
          VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
        [
          job_id,
          user_id,
          full_name,
          email,
          phone,
          gender,
          resumePath,
          contract_answer,
        ]
      );

      res.status(201).json({ message: "Application submitted successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
);

//-------------------API for seeing all the jobs they applied to-----------------//

app.get("/my_applications", authenticateToken, async (req, res) => {
  try {
    const { role, user_id } = req.user;
    if (role !== "job seeker")
      return res.status(403).json({ message: "Access denied" });

    const result = await pool.query(
      `SELECT a.app_id, a.full_name, a.email, a.phone, a.gender, 
              a.resume, a.contract_answer,
              j.title, j.description, j.location
       FROM applications a
       JOIN jobs j ON a.job_id = j.job_id
       WHERE a.seeker_id = $1`,
      [user_id]
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

//-----------PORT----------//

app.listen(port, () => {
  console.log(` Server running at http://localhost:${port}`);
});
