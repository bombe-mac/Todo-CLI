const fs = require('fs');
const { program } = require('commander');

    program
    .name('Todo CLI')
    .description('CLI bades todo with CRUD operations')
    .version('0.0.0');

    program
    .command('add')
    .description('Add todo to list')
    .argument('<todo>')
    .action((todo) => {
        fs.readFile('todo.json', 'utf-8', (err, data) => {
        if (err) {
            console.log('Error reading file');
            return;
        } else {
            let obj = JSON.parse(data);
            let id;
            if (obj.todos.length === 0) {
            id = 1;
            } else {
            id = obj.todos[obj.todos.length - 1].id + 1;
            }

            const newTodo = {
            id: id,
            todo: todo,
            };
            obj.todos.push(newTodo);

            fs.writeFile('todo.json', JSON.stringify(obj), (err) => {
            if (err) {
                console.error('Error writing to file:', err);
                return;
            }
            console.log('File written successfully!');
            });
        }
        });
    });

    program
        .command('disp')
        .description('Display the todos in terminal')
        .action(()=>{
            fs.readFile('todo.json', 'utf-8', (err, data)=>{
                if(err){
                    console.log('error readfing the file');
                }
                else{
                    const obj =JSON.parse(data);
                    obj.todos.map((todo) => {
                        console.log(todo.id, todo.todo)
                    })
                }
            })
        })

program.parse();
