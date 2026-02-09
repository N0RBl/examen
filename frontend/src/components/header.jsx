import { Link } from "react-router-dom";

function Header({ user, setUser }) {
    const logout = () => setUser(null);

    return (
        <header className="max-w h-[60px] justify-center items-center flex bg-black">
            <ul className="flex justify-center text-white gap-5 text-[16px]">
                <li className="cursor-pointer hover:text-gray-500 transition">
                    <Link to="/">Главная</Link>
                </li>
                {user ? (
                    <>
                        <li className="text-gray-300">{user.name}</li>
                        <li
                            className="cursor-pointer hover:text-gray-500 transition"
                            onClick={logout}
                        >
                            Выйти
                        </li>
                    </>
                ) : (
                    <li className="cursor-pointer hover:text-gray-500 transition">
                        <Link to="/auth">Авторизация</Link>
                    </li>
                )}
            </ul>
        </header>
    )
}

export default Header