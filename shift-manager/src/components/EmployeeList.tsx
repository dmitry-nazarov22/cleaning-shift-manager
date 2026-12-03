import type { Employee } from '../domain/models'

interface Props {
    employees: Employee[]
    onAbsent: (employeeId: string) => void
}

export function EmployeeList({ employees, onAbsent }: Props) {
    return (
        <div className="employee-list">
            {employees.map((employee) => (
                <article
                    className="employee-row"
                    key={employee.id}
                    aria-label={employee.name}
                >
                    <div
                        className="avatar"
                        aria-hidden="true"
                    >
                        {employee.name
                            .split(' ')
                            .map((part) => part[0])
                            .join('')}
                    </div>
                    <h3>{employee.name}</h3>
                    <span className={`badge ${employee.available ? 'neutral' : 'danger'}`}>
                        {employee.available ? 'Käytettävissä' : 'Poissa'}
                    </span>
                    {employee.available && (
                        <button
                            className="quiet"
                            onClick={() => onAbsent(employee.id)}
                            aria-label={`Merkitse ${employee.name} poissaolevaksi`}
                        >
                            Merkitse poissaolo
                        </button>
                    )}
                </article>
            ))}
        </div>
    )
}
