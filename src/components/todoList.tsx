import { useState, type ChangeEvent } from "react";

function TodoList() {

    const [input, setInput] = useState<string>("");
    const [list, setList] = useState<string[]>([]);

    function handleAddClick() {
        if (input.trim() === "") return;

        setList((prev) => [...prev, input]);
        setInput("");
    }
    function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
        setInput(event.target.value);
    }

    return (

        <main>
            <h4>TODO APP</h4>

            <input name="todoInput" placeholder="Type and click Add button" aria-label="input textbox" onChange={handleInputChange} value={input} />
            <button aria-label="add button" onClick={handleAddClick}>Add</button>


            <section style={{
                marginTop: "20px",
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                alignItems: "flex-start",

            }}>
                {list.map((listItem, index) =>
                    <div style={{
                        padding: "14px 18px",
                        borderRadius: "12px",
                        backgroundColor: "#ffffff",
                        boxShadow:
                            "0 2px 8px rgba(0,0,0,0.1)",
                        border: "1px solid #e5e5e5",
                        maxWidth: "300px",
                        wordBreak: "break-word",

                    }}
                        key={index}>{listItem}</div>
                )
                }
            </section>

        </main>
    )
}

export default TodoList;