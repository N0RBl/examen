import { useState, useEffect } from "react";

function Main({ user }) {
    const [articles, setArticles] = useState([]);
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");

    useEffect(() => {
        fetch("http://localhost:3001/articles")
            .then(res => res.json())
            .then(data => setArticles(data));
    }, []);

    const addArticle = () => {
        if (!user) return alert("Войдите!");

        fetch("http://localhost:3001/articles", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ user_id: user.id, title, content })
        })
            .then(res => res.json())
            .then(data => {
                if (data.status === "success") {
                    setTitle("");
                    setContent("");
                    setArticles([data.article, ...articles]);
                }
            });
    };

    return (
        <section className="max-w h-[100vh] bg-amber-300 flex justify-center items-center">
            <div className="grid grid-cols-1 gap-4">
                {user && (
                    <>
                        <button
                            onClick={addArticle}
                            className="cursor-pointer w-[150px] h-[30px] text-[16px] border-black border-2 rounded-sm"
                        >
                            Добавить
                        </button>
                        <input
                            type="text"
                            placeholder="Статья"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-[150px] h-[30px] text-[16px] p-3 border-black border-2 rounded-sm"
                        />
                        <textarea
                            placeholder="Текст статьи"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            className="w-[150px] h-[60px] text-[16px] p-3 border-black border-2 rounded-sm"
                        />
                    </>
                )}

                <div>
                    {articles.map(article => (
                        <div key={article.id} className="mb-2 p-2 bg-white border rounded">
                            <h3 className="font-bold">{article.title}</h3>
                            <p>{article.content}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default Main