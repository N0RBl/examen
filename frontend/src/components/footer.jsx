function Footer() {
    return (
        <>
            <footer className="max-w h-[60px] justify-center items-center flex bg-black">
                <ul className="flex justify-center text-white gap-5 text-[16px]">
                    <li className="cursor-pointer hover:text-gray-500 transition">Главная</li>
                    <li className="cursor-pointer hover:text-gray-500 transition">О нас</li>
                    <li className="cursor-pointer hover:text-gray-500 transition">Продукты</li>
                    <li className="cursor-pointer hover:text-gray-500 transition">Связь</li>
                    <li className="cursor-pointer hover:text-gray-500 transition">Авторизация</li>
                </ul>
            </footer>
        </>
    )
}

export default Footer