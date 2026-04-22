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
      className={`flex h-full w-full items-center justify-end border-gray-100 px-10 py-2 font-heading text-xl font-medium uppercase duration-200 hover:bg-secondary md:justify-center md:px-0 md:py-0 md:text-base dark:border dark:border-accent ${isActive ? "border-b-2 border-primary dark:border-b-white" : "border-l"}`}
    >
      {label}
    </Link>
  )
}

export default HeaderButton
