import { Link } from "react-router-dom"
interface HeaderButtonProps {
  label: string
  href: string
  isActive?: boolean
}

const HeaderButton = ({ label, href, isActive }: HeaderButtonProps) => {
  return (
    <Link
      to={href}
      className={`flex h-full w-full items-center justify-center border-gray-100 duration-200 hover:bg-secondary ${isActive ? "border-b-2 border-primary" : "border-l"}`}
    >
      {label}
    </Link>
  )
}

export default HeaderButton
