type Props={
    name:String
    age:number
}

export default function UserCard({name, age}: Props) {
    return (
        <div>
            <p>Name: {name}</p>
            <p>Age: {age}</p>
        </div>
    )
}