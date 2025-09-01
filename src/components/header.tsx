import './header.css'

interface HeaderProps{
    title?: string
}

export function Header({title = "Curso react"}: HeaderProps){
    return(
        <header className="header">
            <h1 className="title">{title}</h1>

            <hr />
        </header>
    )
}