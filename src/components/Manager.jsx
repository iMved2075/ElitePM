import { useRef, useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const passwordRef = useRef();
  const [form, setform] = useState({ site: "", username: "", password: "" });
  const [passwordArray, setpasswordArray] = useState([]);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    console.log(passwords);
    setpasswordArray(passwords);
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const showPassword = () => {
    if (ref.current.src.includes("/icons/eye-slash-solid-full.png")) {
      ref.current.src = "/icons/eye-solid-full.png";
      passwordRef.current.type = "password";
    } else {
      ref.current.src = "/icons/eye-slash-solid-full.png";
      passwordRef.current.type = "text";
    }
  };
  const savePassword = async () => {
    if (
      form.site.length > 3 &&
      form.username.length > 3 &&
      form.password.length > 3
    ) {
      if (form.id) {
        await fetch("http://localhost:3000/", {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: form.id }),
        });
      }
      setpasswordArray([...passwordArray, { ...form, id: uuidv4() }]);

      await fetch("http://localhost:3000/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, id: uuidv4() }),
      });

      setform({ site: "", username: "", password: "" });
      console.log(...passwordArray, form);
      toast("Password saved!", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    } else {
      toast("Error: Password not saved!");
    }
  };

  const deleteInfo = async (id) => {
    let c = confirm("Do you really want to delete this password?");
    if (c) {
      console.log("Deleting username and password with id : ", id);
      setpasswordArray(passwordArray.filter((item) => item.id !== id));
      let res = await fetch("http://localhost:3000/", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      toast("Password deleted!", {
        position: "bottom-right",
        autoClose: 2000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
      });
    }
  };

  const editInfo = (id) => {
    console.log("Editing username and password with id : ", id);
    setform({ ...passwordArray.filter((item) => item.id === id)[0], id: id });
    setpasswordArray(passwordArray.filter((item) => item.id !== id));
  };

  const handleChange = (e) => {
    setform({ ...form, [e.target.name]: e.target.value });
  };

  const copyText = (text) => {
    toast("🦄Copied to Clipboard!", {
      position: "bottom-right",
      autoClose: 2000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  return (
    <>
      <ToastContainer
        position="bottom-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
      <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]">
        <div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div>
      </div>
      <div className="mycontainer min-h-[86.2vh]">
        <h1 className="text-4xl font-bold text-center">
          <span className="text-green-700">&lt;</span>
          <span>Elite</span>
          <span className="text-green-700">PM/&gt;</span>
        </h1>
        <p className="text-shadow-indigo-950 text-lg text-center">
          Your own password manager
        </p>
        <div className="flex flex-col items-center p-4 gap-4">
          <input
            value={form.site}
            onChange={handleChange}
            placeholder="Enter the website URl"
            className="rounded-full w-full bg-white border-cyan-500 border-2 text-black px-4 py-1"
            type="text"
            name="site"
          />
          <div className="flex flex-col md:flex-row gap-8 justify-between w-full">
            <input
              value={form.username}
              onChange={handleChange}
              placeholder="Enter Username"
              className="w-full border-cyan-500 border-2 px-4 py-1 text-black rounded-full bg-white"
              type="text"
              name="username"
            />
            <div className="relative w-full">
              <input
                ref={passwordRef}
                value={form.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full border-cyan-500 border-2 px-4 py-1 text-black rounded-full bg-white"
                type="password"
                name="password"
              />
              <span
                className="absolute right-2 top-2 cursor-pointer"
                onClick={showPassword}
              >
                <img
                  ref={ref}
                  src="/icons/eye-solid-full.png"
                  className="opacity-50"
                  width={20}
                  height={20}
                  alt="eye"
                />
              </span>
            </div>
          </div>
          <button
            onClick={savePassword}
            className="border flex justify-center items-center gap-2 bg-cyan-500 hover:bg-sky-400 transition duration-500 w-fit rounded-full px-4 py-1"
          >
            <lord-icon
              src="https://cdn.lordicon.com/efxgwrkc.json"
              trigger="hover"
            ></lord-icon>
            Save
          </button>
        </div>
        <div className="passwords">
          <h2 className="text-cyan-900 text-2xl font-bold py-2">
            Your Passwords
          </h2>
          {passwordArray.length === 0 && (
            <div className="text-lg">No passwords to show</div>
          )}
          {passwordArray.length != 0 && (
            <table className="table-fixed w-full rounded-lg overflow-hidden mb-10">
              <thead className="bg-cyan-600 text-white">
                <tr>
                  <th className="py-1">Website</th>
                  <th className="py-1">Username</th>
                  <th className="py-1">Password</th>
                  <th className="py-1">Action</th>
                </tr>
              </thead>
              <tbody className="bg-cyan-100">
                {passwordArray.map((item, index) => {
                  return (
                    <tr key={index}>
                      <td className="border border-white py-1 break-all">
                        <div className="flex justify-between items-center px-5">
                          <a
                            href={item.site}
                            target="_blank"
                            className="break-all"
                          >
                            {item.site}
                          </a>
                          <div
                            className="lordiconcopy size-7 cursor-pointer"
                            onClick={() => copyText(item.site)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="border border-white py-1 break-all">
                        <div className="flex justify-between items-center px-5">
                          <span className="break-all">{item.username}</span>
                          <div
                            className="lordiconcopy size-7 cursor-pointer"
                            onClick={() => copyText(item.username)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="border border-white py-1 break-all">
                        <div className="flex justify-between items-center px-5">
                          <span className="break-all">{"*".repeat(item.password.length)}</span>
                          <div
                            className="lordiconcopy size-7 cursor-pointer"
                            onClick={() => copyText(item.password)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/iykgtsbt.json"
                              trigger="hover"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                            ></lord-icon>
                          </div>
                        </div>
                      </td>
                      <td className="border border-white py-1">
                        <div className="flex justify-center gap-5">
                          <span
                            className="cursor-pointer mx-1"
                            onClick={() => editInfo(item.id)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/gwlusjdu.json"
                              trigger="morph"
                              state="morph-trash-full-to-empty"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingRight: "3px",
                              }}
                            ></lord-icon>
                          </span>
                          <span
                            className="cursor-pointer mx-1"
                            onClick={() => deleteInfo(item.id)}
                          >
                            <lord-icon
                              src="https://cdn.lordicon.com/xyfswyxf.json"
                              trigger="morph"
                              state="morph-trash-full-to-empty"
                              style={{
                                width: "25px",
                                height: "25px",
                                paddingTop: "3px",
                                paddingLeft: "3px",
                              }}
                            ></lord-icon>
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </>
  );
};

export default Manager;
