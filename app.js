const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');
const dosyaYolu = path.join(__dirname, "db.json");


const getTodos = async () => {

    const data = await fs.readFile(dosyaYolu, "utf-8");
    return JSON.parse(data);

}


const addTodo = async (newData) => {

    try {
        let allData = await getTodos();

        allData = [...allData, newData];

        await fs.writeFile(dosyaYolu, JSON.stringify(allData));

        console.log("Todo başarıyla eklendi")
    } catch (error) {
        console.log(error)
    }

}


const deleteTodo = async (id) => {

    try {
        const allTodos = await getTodos();

        const findTodo = allTodos.find((todo) => todo.id === id);

        if (!findTodo) return console.log("Todo bulunamadi...");

        const newTodoList = allTodos.filter((todo) => todo.id !== id);

        await fs.writeFile(dosyaYolu, JSON.stringify(newTodoList));

        console.log("Todo başarıyla silindi...")


    } catch (error) {
        console.log(error)
    }



}

const updateTodo = async (id, newData) => {

    try {
        const allTodos = await getTodos();

        const findTodo = allTodos.find((todo) => todo.id === id);

        if (!findTodo) return console.log("Todo bulunamadi...");

        const updateTodo = allTodos.map((todo) => todo.id === id ? { ...findTodo,...newData } : todo);

        fs.writeFile(dosyaYolu, JSON.stringify(updateTodo));

        console.log("Todo başarıyla güncellendi...");
    } catch (error) {
        console.log(error)
    }

}

const checkStatus = async (status) => {

    try {

        const allTodos = await getTodos();

        const todos = allTodos.filter((todo) => todo.status === status);

        console.log(todos)


    } catch (error) {
        console.log(error)
    }

}


const markInProgres = async(id) => {

    try {

        const allTodos = await getTodos();

        const findTodo = allTodos.find((todo) => todo.id === id)

        if(!findTodo) return console.log("Todo bulunamadi...");

        const updatedTodo = allTodos.map((todo) => todo.id === id ? {...todo,status:"in_progress"} : todo);

        fs.writeFile(dosyaYolu,JSON.stringify(updatedTodo));

        console.log("Status başarıyla güncellendi...");

        
    } catch (error) {
        console.log(error)
    }


}

const markDone = async(id) => {

    try {

        const allTodos = await getTodos();

        const findTodo = allTodos.find((todo) => todo.id === id)

        if(!findTodo) return console.log("Todo bulunamadi...");

        const updatedTodo = allTodos.map((todo) => todo.id === id ? {...todo,status:"done"} : todo);

        fs.writeFile(dosyaYolu,JSON.stringify(updatedTodo));

        console.log("Status başarıyla güncellendi...");

        
    } catch (error) {
        console.log(error)
    }


}

async function main() {



    const base = process.argv[2]
    const statusBase = process.argv[3]

    const randomId = crypto.randomUUID();

    if (base === 'list' && (statusBase === 'done' || statusBase === 'in_progress' || statusBase === 'todo')) {

        checkStatus(statusBase);

        return;

    } else if (base === 'list') {

        const list = await getTodos();

        console.log(list);

        return;

    } else if (base === 'add') {

        addTodo({ id: randomId, todo: process.argv[3], status: "todo" , created_at:new Date() , updated_at:null});
        return;

    } else if (base === "delete") {
        const id = process.argv[3];
        deleteTodo(id);
        return
    } else if (base === 'update') {

        const id = process.argv[3];
        const data = process.argv[4];

        const newData = { id: id, todo: data , updated_at:new Date() };

        updateTodo(id, newData);
        return;

    }else if(base === 'mark-in-progress') {
        markInProgres(process.argv[3]);
        return;
    }else if(base === 'mark-in-done') {
        markDone(process.argv[3]);
        return;
    }
    





}


main();