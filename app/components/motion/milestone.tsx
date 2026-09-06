type MilestoneProps = {
  value: number;
  suffix: string;
  context: string;
};





export default function Milestone({ value,suffix,context,}:MilestoneProps){


    return (

     <div data-milestone className="flex flex-col">
              
           <h4 data-counter data-value={value} data-suffix={suffix}         className="font-display text-[clamp(3.2rem,6.1vw,4.6rem)] font-bold uppercase leading-[1.2] tracking-[-0.035em]">
        
            0{suffix}

            </h4>
            <span>{context}</span>

            
    </div>  

    )


}