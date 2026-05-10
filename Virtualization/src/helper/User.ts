export type User = {
    id: number;
    name: string;
}
const CreateUser = (): User[] => {
    const users :User[] = [];
    for (let index = 0; index < 10000; index++) {
        users.push({id: index, name: `User${index}`});
    }
    return users;
}
export default CreateUser;