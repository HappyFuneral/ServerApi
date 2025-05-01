package org.justice.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.HashSet;
import java.util.List;
import java.util.Set;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Table(name = "user_group")
public class Group {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private int priority;

    @ManyToMany(fetch = FetchType.EAGER)
    private Set<Permission> permissions;
    private String name;

    public Group (String name){
        setName(name);
        setPriority(0);
        setPermissions(new HashSet<>());
    }
}
