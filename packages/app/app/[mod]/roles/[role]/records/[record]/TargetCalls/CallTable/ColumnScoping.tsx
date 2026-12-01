import Switch from "@/ui/Switch"
import classes from "./style.module.css"

interface Props {
  label: string
  isWildcarded?: boolean
}
const ColumnScoping: React.FC<Props> = ({ label, isWildcarded }) => {
  return (
    <div>
      <Switch
        label={<span className={classes.columnScopingLabel}>{label}</span>}
        disabled
        checked={!!isWildcarded}
      />
    </div>
  )
}

export default ColumnScoping
