import CatForm from '../../../components/CatForm';
export default async function Page({params}){const {id}=await params;return <CatForm id={id}/>;}
