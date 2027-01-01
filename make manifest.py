import os
import json

# print(os.listdir('sprite/pipe'))

#going through the files and adding them to a list <3
def structure_files(directory_name):
    result = {"files":[]}
    for item in os.listdir(directory_name):
        if os.path.isdir(directory_name + '/' + item):
            result[item] = structure_files(directory_name + '/' + item)

        else:
            result.get("files").append(item)

    return result

full_directory = structure_files('src')

#add to the json file
with open("manifest.JSON", "w") as f:
     json.dump(full_directory, f)
     f.write("\n")

