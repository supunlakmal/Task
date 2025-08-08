"use client";

import { useCallback, useEffect, useState } from "react";
import { debounce } from "lodash";

// {
//   "id": 1,
//   "name": "Leanne Graham",
//   "email": "Sincere@april.biz",
//   "company": {
//     "name": "Romaguera-Crona"
//   },
//   "address": {
//     "city": "Gwenborough"
//   }
// }

interface company {
  name: string;
}

interface address {
  city: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  company: company;
  address: address;
}

export default function Home() {
  const [users, setUsers] = useState<User[] | null>(null);

  const [filterUserData, setFilterUserData] = useState<User[] | null>(null);

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const [companyList, setCompanyList] = useState<string[] | null>(null);
  const [selectedCompanyName, setSelectedCompanyName] = useState<string>("");
  const [searchText, setSearchText] = useState<string>("");

  useEffect(() => {
    if (users) {
      const companyNameList = users?.map((user) => user.company.name);
      setCompanyList(companyNameList);
    }
  }, [users]);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);

      const url = "https://jsonplaceholder.typicode.com/users";
      try {
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        setUsers(result);

        // console.log(result);
      } catch (error) {
        setError(error);
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, []);

  // const filter = useCallback(
  //   (searchText: string) => {
  //     let filteredData = users?.filter((user) =>
  //       user.name.includes(searchText)
  //     );

  //     filteredData && setFilterUserData(filteredData);
  //   },
  //   [users, selectedCompanyName]
  // );

  useEffect(() => {
    let filteredData;
    if (searchText !== "") {
      filteredData = users?.filter((user) => {
        const name = user.name.toLocaleLowerCase();
        return name.includes(searchText.toLocaleLowerCase());
      });
    }

    if (selectedCompanyName !== "") {
      filteredData = users?.filter(
        (user) => user.company.name === selectedCompanyName
      );
    }

    filteredData ? setFilterUserData(filteredData) : setFilterUserData(null);
  }, [selectedCompanyName, searchText]);

  const debounceSearch = useCallback(
    debounce((e) => {
      setSearchText(e.target.value);
    }, 500),
    []
  );

  if (loading) {
    return <div>Loading..</div>;
  }

  const UserCard = ({ user }: { user: User }) => {
    return (
      <div className="border  ">
        Id:{user.id}
        <br />
        Name:{user.name} <br /> Email:{user.email}
        <br /> Company:{user.company.name}
        <br /> City:{user.address.city}
      </div>
    );
  };

  return (
    <>
      {error && <div className="w-full text-red-400">{error}</div>}

      {/* APP */}

      <div className="mb-10">
        <div className="w-full mb-5">
          <input
            className="h-10 p-5 rounded-2xl bg-white"
            type="text"
            onChange={debounceSearch}
          ></input>
        </div>

        <div className="flex gap-4 items-center">
          <select
            className="h-10 p-5 rounded-2xl bg-white text-black "
            onChange={(e) => {
              setSelectedCompanyName(e.target.value);
            }}
          >
            <option value={""}>Select the Company</option>
            {companyList?.map((company, index) => {
              return (
                <option key={index} value={company}>
                  {company}
                </option>
              );
            })}
          </select>

          <div>Results: {filterUserData?.length || users?.length}</div>
        </div>
      </div>

      <div className="grid  gap-2  grid-cols-3 ">
        {/* List */}

        {filterUserData?.length ? (
          filterUserData?.map((user, index) => {
            return <UserCard user={user} key={index} />;
          })
        ) : selectedCompanyName != "" || searchText != "" ? (
          <>No Data Available</>
        ) : (
          users?.map((user, index) => {
            return <UserCard user={user} key={index} />;
          })
        )}
      </div>
    </>
  );
}
