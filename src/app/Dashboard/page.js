"use client";

import { useState, useRef, useEffect } from "react";
import Footer from "@/app/components/footer"; //footer component
import Image from "next/image";
import axios from "axios";
import Header_new from "@/app/components/header_new"; //header component
import { toast } from "react-toastify"; //react toast component
import { useSessionStorage } from "@/app/utils/useSessionStorage";
import Menu from "@/app/components/Dashboardmenu"; //dashboard menu component
import EditIcon from "@mui/icons-material/Edit"; //edit icon

import dayjs from "dayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

export default function Dashboard() {
  const apiRoute = process.env.API_ROUTE; //api base url
  const toastId = useRef(null);
  //const userImg = useSessionStorage()?.userImage;
  const userId = useSessionStorage()?.userId; //user id
  const [isLoaded, setIsLoaded] = useState(true);
  const [userdata, setUserData] = useState({});
  const [data, setData] = useState(null);
  const [userImg, setUserImg] = useState(); //user image
  const [dob, setDob] = useState(""); //date of birth
  const [doa, setDoa] = useState("");
  //format date into //dd/mm/yyyy into yyyy-mm-dd
  async function convertDate(dateString) {
    if (dateString) {
      const [day, month, year] = await dateString?.split("/");
      // Create a future Date object (e.g., December 31st of the same year)
      const futureDate = new Date(year, 11, 31, 0, 0, 0, 0); // Year, month (December), day, hours, minutes, seconds, milliseconds
      // Adjust month and day based on the input date
      futureDate.setDate(day);
      futureDate.setMonth(month - 1); // Month is zero-indexed
      // Format the Date object manually (alternative approach)
      const formattedYear = futureDate
        .getFullYear()
        .toString()
        .padStart(4, "0");
      const formattedMonth = (futureDate.getMonth() + 1)
        .toString()
        .padStart(2, "0");
      const formattedDay = futureDate.getDate().toString().padStart(2, "0");
      // Format the Date object to the desired format (yyyy-mm-dd)
      const formattedDate1 = `${formattedYear}/${formattedMonth}/${formattedDay}`;
      //  console.log(formattedDate1, (futureDate.getMonth()+1).toString())
      return formattedDate1;
    }
  }

  useEffect(() => {
    const getProfile = async () => {
      let data = JSON.stringify({ userId: userId, viewId: userId });
      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `${apiRoute}/userprofile`,
        headers: { "Content-Type": "application/json" },
        data: data,
      };
      setIsLoaded(true);
      const response = await axios.request(config);
      setUserData(response?.data.Data);
      setUserImg(response?.data?.Data?.userImage);
      setData({
        userId: userId,
        name: response?.data?.Data?.name,
        about: response?.data?.Data?.about,
        facebook: response?.data?.Data?.facebook,
        twitter: response?.data?.Data?.twitter,
        instagram: response?.data?.Data?.instagram,
        youtube: response?.data?.Data?.youtube,
        linkedin: response?.data?.Data?.linkedin,
        snapchat: response?.data?.Data?.snapchat,
        gender: response?.data?.Data?.gender,
        phone: response?.data?.Data?.phone || "",
        age: response?.data?.Data?.age || "",
        dob: response?.data?.Data?.dob,
        anniversary: response?.data?.Data?.anniversary,
        maritalStatus: response?.data?.Data?.maritalStatus,
      });
      //console.log(reOur Initiativessponse.data.Data)

      const formattedDOB = await convertDate(response?.data?.Data?.dob); //passing the date dd/mm/yyyy in function convertDate and converting into yyyy/mm/ddn format
      const formattedDOA = await convertDate(response?.data?.Data?.anniversary);
      setDob(formattedDOB);
      setDoa(formattedDOA);
      setInterval(() => {
        setIsLoaded(false);
      }, 1200);
    };
    if (isLoaded) {
      getProfile();
    }
  }, [apiRoute, userId, dob, isLoaded]);

  //user profile image change function
  const changeImg = (e) => {
    const file = e.target.files[0];

    // Check if a file is selected
    if (file) {
      // Create a temporary URL for the selected image to preview
      const previewUrl = URL.createObjectURL(file);
      setUserImg(previewUrl); // Update state to show the preview

      // Prepare form data for upload
      var formdata = new FormData();
      formdata.append("userId", userId);
      formdata.append("profile_image", file);

      let config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `${apiRoute}/updateprofileimage`,
        data: formdata,
      };

      axios
        .request(config)
        .then((response) => {
          setIsLoaded(false);
          if (response.data.Status === true) {
            localStorage.setItem("profileImage", response.data.newImage);
            setInterval(() => {
              setIsLoaded(false);
              getProfile(); // Fetch updated profile info if needed
            }, 1000);
            window.location.reload();
          }
        })
        .catch((error) => {
          console.log(error);
        });
    }
  };
  //update user profile information
  const submitUpdate = async () => {
    pendingPopup();
    let config = {
      method: "post",
      maxBodyLength: Infinity,
      url: `${apiRoute}/updateprofile`,
      headers: { "Content-Type": "application/json" },
      data: data,
    };
    axios
      .request(config)
      .then(async (response) => {
        const data1 = await response.data;
        // console.log("data1", data1);
        function successPopup() {
          toast.success(`${data1.Message}`);
          toast.dismiss(toastId.current);
        }
        function failPopup() {
          toast.error(`${data1.Message}`);
          toast.dismiss(toastId.current);
        }

        {
          data1.Status === true ? successPopup() : failPopup();
        }
      })
      .catch((error) => {
        console.log(error);
      });
    function pendingPopup() {
      toastId.current = toast.loading("Updating");
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target; // Destructure name and value
    setData((prevData) => ({
      ...prevData,
      [name]: value, // Update the specific key-value pair
    }));
  };
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(userdata?.name);

  const handleNameChange = (e) => {
    const newName = e.target.value;
    setData((prevData) => ({
      ...prevData,
      name: newName,
    }));
  };

  const saveName = async () => {
    setIsEditing(false);
    try {
      const config = {
        method: "post",
        maxBodyLength: Infinity,
        url: `${apiRoute}/updateprofile`,
        headers: { "Content-Type": "application/json" },
        data: data, // Updated `data` state with the new name
      };

      const response = await axios.request(config);

      if (response.data.Status) {
        toast.success("Name updated successfully!");
        setUserData((prevUserData) => ({
          ...prevUserData,
          name: data.name,
        }));
      } else {
        toast.error("Failed to update name.");
      }
    } catch (error) {
      console.error(error);
      toast.error("An error occurred while updating the name.");
    }
  };

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };
  return (
    <>
      <div id="handler-first"></div>
      <div
        style={{
          position: "sticky",
          top: "0", // Adjust to where you want it to stick relative to the viewport
          zIndex: 1000, // Ensure it stays above other content
          backgroundColor: "#fff", // Optional: Set background to avoid transparency issues
        }}
      >
        {/* header component */}
        <Header_new />
      </div>
      {/* Loading state: show skeleton that resembles actual dashboard structure */}
      {isLoaded && (
        <section className="dashboard_wrapper fade-in">
          <div className="container">
            <div className="row">
              <div className="col-md-12 for-mobile">
                <div className="dashboard_mobile_icon_wrapper">
                  <div className="dashboard_profile_head">
                    <div className="skeleton" style={{ width: 20, height: 20, borderRadius: 4, display: 'inline-block', marginRight: 8 }} />
                    <div className="skeleton" style={{ width: 60, height: 16, borderRadius: 4, display: 'inline-block' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              {/* Side menu skeleton */}
              <div className="col-md-3">
                <div style={{ background: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                  {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} style={{ marginBottom: 12 }}>
                      <div className="skeleton" style={{ height: 16, width: '80%', borderRadius: 6 }} />
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-md-9">
                <div className="dashboard_right_box_cover">
                  {/* Profile section skeleton */}
                  <div className="row">
                    <div className="col-md-12">
                      <div className="dashboard_right_box" style={{ background: '#fff', borderRadius: 12, padding: 20, marginBottom: 20, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
                          {/* Profile picture skeleton */}
                          <div className="skeleton" style={{ width: 100, height: 100, borderRadius: '50%' }} />
                          {/* Update button skeleton */}
                          <div className="skeleton" style={{ width: 100, height: 36, borderRadius: 18 }} />
                        </div>
                        <div className="skeleton" style={{ height: 12, width: '60%', borderRadius: 6, marginTop: 10 }} />
                      </div>
                    </div>
                  </div>

                  {/* User info and form skeleton */}
                  <div className="row">
                    <div className="col-md-6">
                      {/* Name and stats skeleton */}
                      <div style={{ background: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                        <div className="skeleton" style={{ height: 24, width: '50%', borderRadius: 8, marginBottom: 8 }} />
                        <div className="skeleton" style={{ height: 14, width: '35%', borderRadius: 6, marginBottom: 16 }} />
                        
                        {/* Stats row */}
                        <div style={{ display: 'flex', gap: 16, marginBottom: 16 }}>
                          {Array.from({ length: 3 }).map((_, i) => (
                            <div key={i} style={{ flex: 1, textAlign: 'center' }}>
                              <div className="skeleton" style={{ height: 20, width: '60%', borderRadius: 6, margin: '0 auto 6px' }} />
                              <div className="skeleton" style={{ height: 12, width: '80%', borderRadius: 6, margin: '0 auto' }} />
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* About section skeleton */}
                      <div style={{ background: '#fff', borderRadius: 12, padding: 16, marginBottom: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                        <div className="skeleton" style={{ height: 16, width: '30%', borderRadius: 6, marginBottom: 12 }} />
                        <div className="skeleton" style={{ height: 120, borderRadius: 8 }} />
                      </div>
                    </div>

                    <div className="col-md-6">
                      {/* Form fields skeleton */}
                      <div style={{ background: '#fff', borderRadius: 12, padding: 16, boxShadow: '0 1px 4px rgba(0,0,0,0.08)' }}>
                        {Array.from({ length: 6 }).map((_, i) => (
                          <div key={i} style={{ marginBottom: 20 }}>
                            <div className="skeleton" style={{ height: 14, width: '40%', borderRadius: 6, marginBottom: 8 }} />
                            <div className="skeleton" style={{ height: 39, borderRadius: 10 }} />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {!isLoaded && (
        <section className="dashboard_wrapper">
          <div className="container">
            <div className="row">
              <div className="col-md-12 for-mobile">
                <div className="dashboard_mobile_icon_wrapper">
                  <div className="dashboard_profile_head">
                    <Image src="/images/profile-icon.png" alt="profile" fill />{" "}
                    Profile
                  </div>
                  <span className="	fa fa-caret-down"></span>
                </div>
              </div>
            </div>

            <div className="row">
              {/* side menu */}
              <Menu />

              <div className="col-md-9">
                <div className="dashboard_right_box_cover">
                  <div className="row">
                    <div className="col-md-12">
                      <div className="dashboard_right_box">
                        <div
                          className="dashboard_user_pic"
                          style={{
                            width: "100px",
                            display: "inline-block",
                            borderRadius: "50%",
                          }}
                          onClick={() => {
                            // Scroll to the bottom of the screen
                            window.scrollTo({
                              top: document.body.scrollHeight,
                              behavior: "smooth", // Smooth scrolling effect
                            });
                          }}
                        >
                          <div
                            style={{
                              position: "relative",
                              width: "100px",
                              height: "100px",
                              borderRadius: "50%",
                              cursor: "pointer",
                            }}
                          >
                            {/* Image Preview */}
                            <Image
                              src={userImg}
                              alt="profile"
                              layout="fill"
                              objectFit="cover"
                            />
                          </div>
                        </div>

                        <button
                          className="btn-circle"
                          onClick={submitUpdate}
                          style={{
                            display: "inline-block",
                            marginTop: "25px",
                            float: "right",
                          }}
                        >
                          Update
                        </button>
                        <p
                          style={{
                            fontSize: "12px",
                            color: "gray",
                            marginTop: "10px",
                            // cursor: "pointer",
                          }}
                        >
                          You can change your profile picture only through the
                          mobile app.{" "}
                          <span
                            onClick={() => {
                              // Scroll to the bottom of the screen
                              window.scrollTo({
                                top: document.body.scrollHeight,
                                behavior: "smooth", // Smooth scrolling effect
                              });
                            }}
                            style={{
                              fontWeight: "bold", // Make the text bold
                              cursor: "pointer", // Indicate interactivity
                              color: "blue", // Highlight color (adjust as needed)
                              textDecoration: "underline", // Add an underline
                              fontSize: "1.1rem", // Slightly larger font size
                              transition: "color 0.3s ease", // Smooth hover effect
                            }}
                            onMouseEnter={(e) =>
                              (e.target.style.color = "#0056b3")
                            } // Hover effect: change color
                            onMouseLeave={(e) =>
                              (e.target.style.color = "#007bff")
                            } // Revert color on mouse leave
                          >
                             Click here
                          </span>{" "}
                          to download our app.{" "}
                        </p>

                        {/* Download button */}
                      </div>
                    </div>
                  </div>

                  <div className="row">
                    <div className="col-md-6">
                      <div className="dashboard_userinfo">
                        {isEditing ? (
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: "10px",
                            }}
                          >
                            <input
                              type="text"
                              value={data.name || ""}
                              onChange={handleNameChange}
                              autoFocus
                              style={{
                                padding: "8px 12px",
                                fontSize: "16px",
                                border: "1px solid #ccc",
                                borderRadius: "4px",
                                width: "200px", // Adjust the width as per your needs
                                marginRight: "10px", // Space between input and buttons
                              }}
                            />
                            <button
                              onClick={saveName}
                              style={{
                                padding: "8px 16px",
                                fontSize: "16px",
                                backgroundColor: "#4CAF50",
                                color: "#fff",
                                border: "none",
                                borderRadius: "4px",
                                cursor: "pointer",
                                transition: "background-color 0.3s",
                              }}
                            >
                              Save
                            </button>
                            <button
                              onClick={toggleEdit}
                              style={{
                                padding: "8px 16px",
                                fontSize: "16px",
                                backgroundColor: "#f44336",
                                color: "#fff",
                                border: "none",
                                borderRadius: "4px",
                                cursor: "pointer",
                                transition: "background-color 0.3s",
                              }}
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <div>
                            <span>{data?.name || userdata?.name}</span>
                            <EditIcon
                              className="userpic_edit"
                              onClick={toggleEdit}
                            />
                          </div>
                        )}
                        <p>Joined on {userdata?.joinedDate}</p>
                      </div>

                      <div className="dashboard_user_box_data1">
                        <div className="dashboard_user_box_data">
                          <span>{userdata?.activities} </span>
                          <br className="for-mobile" />
                          Activities
                        </div>
                        <div className="dashboard_user_box_data">
                          <span>{userdata?.followers} </span>
                          <br className="for-mobile" />
                          Followers
                        </div>
                        <div className="dashboard_user_box_data">
                          <span>{userdata?.following} </span>
                          <br className="for-mobile" />
                          Following
                        </div>
                      </div>
                      <div className="dashboard_user_box">
                        <label>About</label>
                        <textarea
                          rows="6"
                          value={data?.about}
                          name="about"
                          onChange={handleChange}
                        ></textarea>
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="dashboard_user_box1">
                        {/* <div className="dashboard_user_box">
                        <label>Gender</label>
                        <select
                          value={data?.gender}
                          onChange={handleChange}
                          // defaultValue={data.gender}
                          name="gender"
                        >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                          <option value="Other">Other</option>
                        </select>
                      </div> */}
                        <div className="dashboard_user_box">
                          <label>Gender</label>
                          <select
                            value={data?.gender || ""} // Set to an empty string if no value is selected
                            onChange={handleChange}
                            name="gender"
                          >
                            <option value="" disabled>
                              Select Gender
                            </option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                            <option value="Prefer not to say">Prefer not to say</option>
                          </select>
                        </div>

                        <div className="dashboard_user_box">
                          <label>Phone Number</label>
                          <input
                            type="tel"
                            value={data?.phone || ""}
                            onChange={handleChange}
                            name="phone"
                            placeholder="Enter 10-digit phone number"
                            maxLength={10}
                          />
                        </div>

                        <div className="dashboard_user_box">
                          <label>Age</label>
                          <input
                            type="number"
                            value={data?.age || ""}
                            onChange={handleChange}
                            name="age"
                            placeholder="Enter your age"
                            min="1"
                            max="120"
                          />
                        </div>

                        <div className="dashboard_user_box">
                          <label>Marital Status</label>
                          <select
                            value={data?.maritalStatus || ""}
                            onChange={handleChange}
                            // defaultValue={data.maritalStatus}
                            name="maritalStatus"
                          >
                            <option value="" disabled>
                              Select Status
                            </option>
                            <option value="Married">Married</option>
                            <option value="Single">Single</option>
                          </select>
                        </div>

                        <div className="dashboard_user_box">
                          <label>Date of Birth</label>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              value={dob ? dayjs(dob) : null} // Show previous value if exists, otherwise allow to select
                              onChange={(newValue) => {
                                if (newValue) {
                                  const formattedDate =
                                    newValue.format("DD/MM/YYYY");
                                  setData((prevData) => ({
                                    ...prevData,
                                    dob: formattedDate, // Update the specific key-value pair
                                  }));
                                }
                              }}
                              futureDate={false}
                              format="DD/MM/YYYY"
                              sx={{
                                "& .MuiInputBase-input": {
                                  padding: "0 15px",
                                  height: "39px",
                                  width: "100%",
                                  fontSize: "17px",
                                  border: "none",
                                },
                                "& .MuiOutlinedInput-notchedOutline": {
                                  borderColor: "#000 !important",
                                  borderRadius: "10px",
                                },
                              }}
                              disableFuture // Disable future dates
                            />
                          </LocalizationProvider>
                        </div>

                        <div className="dashboard_user_box">
                          <label>Date of Marriage Anniversary</label>
                          <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <DatePicker
                              value={doa ? dayjs(doa) : null} // Show previous value if exists, otherwise allow to select
                              onChange={(newValue) => {
                                if (newValue) {
                                  const formattedDate =
                                    newValue.format("DD/MM/YYYY");
                                  setData((prevData) => ({
                                    ...prevData,
                                    anniversary: formattedDate, // Update the specific key-value pair
                                  }));
                                }
                              }}
                              futureDate={false}
                              format="DD/MM/YYYY"
                              sx={{
                                "& .MuiInputBase-input": {
                                  padding: "0 15px",
                                  height: "39px",
                                  width: "100%",
                                  fontSize: "17px",
                                  border: "none",
                                },
                                "& .MuiOutlinedInput-notchedOutline": {
                                  borderColor: "#000 !important",
                                  borderRadius: "10px",
                                },
                              }}
                              disableFuture // Disable future dates
                            />
                          </LocalizationProvider>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
      <Footer />
    </>
  );
}
