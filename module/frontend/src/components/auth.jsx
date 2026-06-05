import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Auth({ setUser }) {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleSubmit = () => {
        const url = isLogin ? "http://localhost:3001/login" : "http://localhost:3001/register";
        const body = isLogin
            ? { email: formData.email, password: formData.password }
            : { name: formData.name, email: formData.email, password: formData.password };

        fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    setUser(data.user);
                    navigate("/");
                } else {
                    alert("Ошибка");
                }
            });
    };

    return (
        <section className="max-w h-[100vh] bg-white flex justify-center items-center">
            <div className="grid grid-cols-1 gap-4">
                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Имя"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-[150px] h-[30px] text-[16px] p-3 border-black border-2 rounded-sm"
                    />
                )}

                <input
                    type="email"
                    placeholder="Почта"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-[150px] h-[30px] text-[16px] p-3 border-black border-2 rounded-sm"
                />

                <input
                    type="password"
                    placeholder="Пароль"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-[150px] h-[30px] text-[16px] p-3 border-black border-2 rounded-sm"
                />

                <div className="gap-3 text-center justify-center flex">
                    <button
                        onClick={handleSubmit}
                        className="cursor-pointer w-[70px] h-[30px] text-[16px] border-black border-2 rounded-sm"
                    >
                        {isLogin ? "Войти" : "Зарег"}
                    </button>
                </div>

                <button
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-blue-500 text-sm"
                >
                    {isLogin ? "Нет аккаунта? Регистрация" : "Уже есть аккаунт? Войти"}
                </button>
            </div>
        </section>
    )
}

export default Auth