import type { Employee } from '../domain/models'

export function EmployeeList({ employees }: { employees: Employee[] }) {
  return <div className="employee-list">{employees.map(employee => <article className="employee-row" key={employee.id}>
    <div className="avatar" aria-hidden="true">{employee.name.split(' ').map(part => part[0]).join('')}</div>
    <h3>{employee.name}</h3>
    <span className={`badge ${employee.available ? 'neutral' : 'danger'}`}>{employee.available ? 'Käytettävissä' : 'Poissa'}</span>
    {employee.available && <button className="quiet" disabled title="Poissaolon kirjaus toteutetaan seuraavaksi" aria-label={`Merkitse ${employee.name} poissaolevaksi`}>Merkitse poissaolo</button>}
  </article>)}</div>
}
