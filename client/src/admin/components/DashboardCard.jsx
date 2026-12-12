export default function DashboardCard({title,value,color}){

    return(

        <div className={`rounded-xl shadow-lg p-6 ${color}`}>

            <h3 className="text-lg font-semibold">

                {title}

            </h3>

            <h1 className="text-4xl mt-4 font-bold">

                {value}

            </h1>

        </div>

    );

}