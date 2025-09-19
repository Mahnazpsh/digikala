import React from "react";
import {Provider} from 'react-redux'
import {store} from '../Redux/Store/store.jsx';


export default function ProviderRedux({children}) {
    return (
        <Provider store={store}>
            {children}
        </Provider>
    )
}