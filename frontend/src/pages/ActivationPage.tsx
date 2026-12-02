import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { server } from "../server.ts";

const ActivationPage = () => {
  const { activation_token } = useParams<{ activation_token: string }>();
  const activated = useRef(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    if (!activation_token || activated.current) return;
    activated.current = true;
    const activateEmail = async () => {
      try {
        const res = await axios.post(`${server}/user/activation`, {
          activation_token,
        });
        console.log(res.data.message);
      } catch (error) {
        if (axios.isAxiosError(error)) {
          setError(true);
          // console.log(error.response?.data?.message);
        }
      }
    };
    activateEmail();
  }, [activation_token]);

  return (
    <div className="w-full h-screen flex flex-col items-center justify-center text-center">
      {error ? (
        <p>Token is expired.</p>
      ) : (
        <p>Your account is has been created successfully.</p>
      )}
    </div>
  );
};

export default ActivationPage;
