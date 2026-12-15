import AutoActiveList from "@/components/common/autoactivelist/AutoActiveList";

const Test11 = () => {

  return (
    <>        
        <AutoActiveList interval={5000} className="tab-list">
            <div>첫 번째</div>
            <div>두 번째</div>
            <div>세 번째</div>
            <div>네 번째</div>
        </AutoActiveList>
    </>

  );
};

export default Test11;