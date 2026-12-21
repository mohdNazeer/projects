import { useForm } from "react-hook-form"
import { useNavigate } from "react-router-dom"
import "./LoginPage.css"
const LoginPage = () => {
  const { register, handleSubmit } = useForm()
  const navigate = useNavigate()
  const onSubmit = (data) => {
    navigate("/actualPage", { state: data });
  };
  return (
    <div id="login-container" className="flex">
      <div id="login-sec1">
        <h3>Enter your name</h3>
        <p id="login-para">Enter your name to start chatting.this will be used to identify </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <input id="login-input" type="text" placeholder="enter your name" {...register("name")} />
        <button className="button">continue</button>
      </form>
    </div>
  )
}

export default LoginPage