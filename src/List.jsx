import PropTypes from 'prop-types'
import propTypes from 'prop-types'


function List({category = 'Category', items = []}) {
    
    items.sort((a, b) => a.calories - b.calories)

    const listItems = items.map(item => {
        return (
            <li key={item.id}>{item.name}: <b>{item.calories}</b> </li>
        )
    })

    return (
        <>
            <h3 className="list-category" >{category}</h3>
            <ul className="list-items" >{listItems}</ul>
        </>
        
    )
}

List.propTypes = {
    category: propTypes.string,
    items: PropTypes.arrayOf(PropTypes
                    .shape({
                        id: PropTypes.number, 
                        name: PropTypes.string, 
                        calories: PropTypes.number}))
}

export default List